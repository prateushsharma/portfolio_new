import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/portfolioAnalytics.js', import.meta.url), 'utf8');

// Run the browser module with controlled Vite variables and DOM primitives.
// The PostHog snippet queues real capture calls; no network requests are made.
function setup({ env = {}, hostname = 'portfolio.test', dnt = '0', observer = true } = {}) {
  const scripts = [];
  const observers = [];
  const frames = new Map();
  const sections = [{ id: 'hero' }, { id: 'projects' }, { id: 'contact' }];
  let nextFrame = 1;

  function eventTarget() {
    const listeners = new Map();
    return {
      listeners,
      addEventListener(name, callback) {
        if (!listeners.has(name)) listeners.set(name, new Set());
        listeners.get(name).add(callback);
      },
      removeEventListener(name, callback) {
        listeners.get(name)?.delete(callback);
      },
      emit(name, event = {}) {
        listeners.get(name)?.forEach(callback => callback(event));
      },
    };
  }

  const window = {
    ...eventTarget(),
    location: { hostname },
    innerHeight: 800,
    scrollY: 0,
    requestAnimationFrame(callback) {
      const id = nextFrame++;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame(id) { frames.delete(id); },
  };
  const document = {
    ...eventTarget(),
    documentElement: { scrollHeight: 4800 },
    createElement() { return {}; },
    getElementsByTagName() {
      return [{ parentNode: { insertBefore(script) { scripts.push(script); } } }];
    },
    querySelectorAll(selector) {
      assert.equal(selector, 'main section[id]');
      return sections;
    },
  };
  class Element {
    constructor({ href = '', label = '', tag = 'A', project } = {}) {
      this.href = href;
      this.innerText = label;
      this.tagName = tag;
      this.project = project;
    }
    getAttribute(name) { return name === 'href' ? this.href : null; }
    hasAttribute(name) { return name === 'download' && this.href === '/resume.pdf'; }
    closest(selector) {
      if (selector === 'a,button,[role="button"]') return this;
      if (selector === 'section') return { id: 'projects' };
      if (selector === '[data-analytics-project]' && this.project) {
        return { getAttribute: () => this.project };
      }
      return null;
    }
  }
  class IntersectionObserver {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.targets = new Set();
      this.disconnected = false;
      observers.push(this);
    }
    observe(target) { this.targets.add(target); }
    unobserve(target) { this.targets.delete(target); }
    disconnect() { this.disconnected = true; this.targets.clear(); }
    enter(target) { this.callback([{ target, isIntersecting: true }]); }
  }
  if (observer) window.IntersectionObserver = IntersectionObserver;
  const variables = {
    PROD: true,
    VITE_POSTHOG_PROJECT_TOKEN: 'phc_test_token',
    VITE_POSTHOG_HOST: 'https://eu.i.posthog.com',
    ...env,
  };
  const context = vm.createContext({
    window, document, navigator: { doNotTrack: dnt }, Element, IntersectionObserver,
  });
  // Only replace the Vite env expression and the module's single export.
  vm.runInContext(
    source.replaceAll('import.meta.env', JSON.stringify(variables))
      .replace('export function initPortfolioAnalytics', 'function initPortfolioAnalytics'),
    context,
  );
  return {
    window, document, scripts, observers, sections, frames, Element,
    init: () => vm.runInContext('initPortfolioAnalytics()', context),
    events: name => (window.posthog || [])
      .filter(item => item[0] === 'capture' && item[1] === name),
    flush() {
      for (const [id, callback] of [...frames]) {
        frames.delete(id);
        callback();
      }
    },
  };
}

test('tracking stays off without configuration, in development, on loopback, or with DNT', () => {
  for (const options of [
    { env: { VITE_POSTHOG_PROJECT_TOKEN: undefined } },
    { env: { VITE_POSTHOG_PROJECT_TOKEN: '   ' } },
    { env: { VITE_POSTHOG_PROJECT_TOKEN: 'phc_REPLACE_WITH_YOUR_PROJECT_TOKEN' } },
    { env: { PROD: false } },
    { hostname: 'localhost' },
    { hostname: '127.0.0.1' },
    { hostname: '[::1]' },
    { dnt: '1' },
  ]) {
    const app = setup(options);
    assert.equal(app.init(), undefined);
    assert.equal(app.scripts.length, 0);
    assert.equal(app.document.listeners.size, 0);
    assert.equal(app.observers.length, 0);
  }
});

test('configured mounts observe sections and clean up without duplicating SDK or listeners', () => {
  const app = setup();
  const cleanup = app.init();
  assert.equal(app.scripts.length, 1);
  assert.equal(app.scripts[0].src, 'https://eu-assets.i.posthog.com/static/array.js');
  assert.equal(app.window.posthog._i.length, 1);
  assert.equal(app.observers[0].targets.size, 3);
  assert.equal(app.observers[0].options.threshold, 0);
  cleanup();
  assert.equal(app.document.listeners.get('click').size, 0);
  assert.equal(app.window.listeners.get('scroll').size, 0);
  assert.equal(app.window.listeners.get('resize').size, 0);
  assert.equal(app.frames.size, 0);
  assert.equal(app.observers[0].disconnected, true);
  const cleanupAgain = app.init();
  assert.equal(app.scripts.length, 1);
  assert.equal(app.window.posthog._i.length, 1);
  assert.equal(app.document.listeners.get('click').size, 1);
  cleanupAgain();
});

test('section and scroll milestones are recorded once per page load across remounts', () => {
  const app = setup();
  const cleanup = app.init();
  app.observers[0].enter(app.sections[1]);
  app.observers[0].enter(app.sections[1]);
  assert.equal(app.events('section_view').length, 1);
  assert.equal(app.events('section_view')[0][2].section, 'projects');
  app.window.scrollY = 4000;
  app.flush();
  assert.equal(app.events('scroll_milestone').length, 5);
  cleanup();
  const cleanupAgain = app.init();
  assert.equal(app.observers[1].targets.has(app.sections[1]), false);
  app.flush();
  assert.equal(app.events('scroll_milestone').length, 5);
  cleanupAgain();
});

test('clicks attribute projects and resume actions while omitting destination queries and emails', () => {
  const app = setup();
  const cleanup = app.init();
  app.document.emit('click', { target: new app.Element({
    href: 'https://github.com/ExternEVM?source=test#readme', label: 'GitHub', project: 'ExternEVM',
  }) });
  const github = app.events('github_click')[0][2];
  assert.equal(github.project, 'ExternEVM');
  assert.equal(github.section, 'projects');
  assert.equal(github.destination, 'https://github.com/ExternEVM');
  app.document.emit('click', { target: new app.Element({
    href: '/resume.pdf', label: 'Download Resume',
  }) });
  assert.equal(app.events('resume_download').length, 1);
  app.document.emit('click', { target: new app.Element({
    href: 'mailto:test@example.com', label: 'Send Email',
  }) });
  assert.equal(app.events('email_click')[0][2].destination, 'mailto:');
  assert.equal(app.events('portfolio_click').length, 3);
  cleanup();
});

test('click tracking works even if IntersectionObserver is unavailable', () => {
  const app = setup({ observer: false });
  const cleanup = app.init();
  app.document.emit('click', { target: new app.Element({
    href: '#projects', label: 'View Projects',
  }) });
  assert.equal(app.events('view_projects_click').length, 1);
  assert.equal(app.observers.length, 0);
  cleanup();
});

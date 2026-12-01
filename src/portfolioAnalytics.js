/**
 * Private portfolio engagement events (PostHog).
 * Disabled until VITE_POSTHOG_PROJECT_TOKEN is set.
 * Disabled on localhost.
 */

const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN?.trim();

const host =
  import.meta.env.VITE_POSTHOG_HOST?.trim() ||
  "https://us.i.posthog.com";

const enabled = Boolean(
  token &&
  !token.startsWith("%") &&
  !token.includes("REPLACE_WITH") &&
  import.meta.env.PROD &&
  !["localhost", "127.0.0.1", "[::1]", "::1"].includes(window.location.hostname) &&
  !navigator.doNotTrack?.includes("1")
);

// Keep SDK initialization and visit milestones stable across React remounts.
let initialized = false;
const reachedScrollMilestones = new Set();
const viewedSections = new Set();

function loadPostHog() {
  // Load PostHog asynchronously.
  !function(t,e){
    var o,n,p,r;
    e.__SV||(window.posthog=e,e._i=[],
    e.init=function(i,s,a){
      function g(t,e){
        var o=e.split(".");
        2==o.length&&(t=t[o[0]],e=o[1]),
        t[e]=function(){
          t.push([e].concat(
            Array.prototype.slice.call(arguments,0)
          ))
        }
      }
      (p=t.createElement("script")).type="text/javascript",
      p.crossOrigin="anonymous",
      p.async=!0,
      p.src=s.api_host.replace(
        ".i.posthog.com",
        "-assets.i.posthog.com"
      )+"/static/array.js",
      (r=t.getElementsByTagName("script")[0])
        .parentNode.insertBefore(p,r);

      var u=e;

      for(
        void 0!==a?u=e[a]=[]:a="posthog",
        u.people=u.people||[],
        Object.defineProperty(u,"toString",{
          configurable:!0,
          enumerable:!0,
          writable:!0,
          value:function(t){
            var e="posthog";
            return "posthog"!==a&&(e+="."+a),
            t||(e+=" (stub)"),e
          }
        }),
        u.people.toString=function(){
          return u.toString(1)
        },
        o="capture identify alias people.set people.set_once register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags reloadFeatureFlags get_distinct_id group setPersonProperties".split(" "),
        n=0;
        n<o.length;
        n++
      )g(u,o[n]);

      e._i.push([i,s,a])
    })
  }(document,window.posthog||[]);

  window.posthog.init(token, {
    api_host: host,

    capture_pageview: true,
    capture_pageleave: true,

    autocapture: false,

    disable_session_recording: true,
    disable_surveys: true,

    advanced_disable_decide: true,

    person_profiles: "identified_only",

    persistence: "localStorage+cookie",

    mask_all_text: true,
    mask_all_element_attributes: true,

    respect_dnt: true,
  });
}

/**
 * Send a custom analytics event.
 */
function capture(event, properties = {}) {
  if (enabled) {
    window.posthog?.capture(event, properties);
  }
}

/**
 * Identify the clicked element.
 */
function labelOf(el) {
  const label =
    el.getAttribute("data-analytics-label") ||
    el.getAttribute("aria-label") ||
    el.getAttribute("title") ||
    el.innerText ||
    el.textContent ||
    el.tagName;

  return String(label)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}

/**
 * Classify different interactions.
 */
function classify(el, label, href) {
  if (
    el.hasAttribute("download") ||
    /\/resume\.pdf(?:$|[?#])/i.test(href)
  ) {
    return "resume_download";
  }

  if (href.includes("github.com/")) {
    return "github_click";
  }

  if (href.startsWith("mailto:")) {
    return "email_click";
  }

  if (href.includes("linkedin.com")) {
    return "linkedin_click";
  }

  if (
    href.includes("x.com/") ||
    href.includes("twitter.com/")
  ) {
    return "social_click";
  }

  if (
    label.toLowerCase().includes("view projects")
  ) {
    return "view_projects_click";
  }

  if (href.startsWith("#")) {
    return "navigation_click";
  }

  if (el.tagName === "BUTTON") {
    return "button_click";
  }

  return "link_click";
}

/**
 * Track clickable elements across the portfolio.
 */
function trackClicks() {
  const onClick = (event) => {
    const el =
      event.target instanceof Element
        ? event.target.closest(
            'a,button,[role="button"]'
          )
        : null;

    if (!el) return;

    const label = labelOf(el);

    const rawHref =
      el.getAttribute("href") || "";

    const category = classify(
      el,
      label,
      rawHref
    );

    const section =
      el.closest("section")?.id ||
      (el.closest("header")
        ? "header"
        : "footer");

    const projectCard = el
      .closest("[data-analytics-project]")
      ?.getAttribute("data-analytics-project");

    // Avoid sending email addresses
    // or URL query strings.
    const destination =
      rawHref.startsWith("mailto:")
        ? "mailto:"
        : rawHref.split(/[?#]/)[0];

    const props = {
      label,
      section,
      destination,

      element: el.tagName.toLowerCase(),

      ...(projectCard
        ? { project: projectCard }
        : {}),
    };

    capture("portfolio_click", {
      ...props,
      category,
    });

    capture(category, props);
  };

  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}

/**
 * Record scrolling milestones.
 *
 * Each milestone is recorded once
 * per page load.
 */
function trackScroll() {
  let frameId = null;

  const milestones = [
    25,
    50,
    75,
    90,
    100,
  ];

  function update() {
    frameId = null;

    const available =
      document.documentElement.scrollHeight -
      window.innerHeight;

    if (available <= 0) return;

    const percentage = Math.min(
      100,
      Math.max(
        0,
        Math.round(
          (window.scrollY / available) * 100
        )
      )
    );

    milestones.forEach((milestone) => {
      if (
        percentage >= milestone &&
        !reachedScrollMilestones.has(milestone)
      ) {
        reachedScrollMilestones.add(milestone);

        capture("scroll_milestone", {
          depth_percent: milestone,
        });
      }
    });
  }

  function onScroll() {
    if (frameId === null) {
      frameId = window.requestAnimationFrame(update);
    }
  }

  window.addEventListener(
    "scroll",
    onScroll,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    onScroll,
    { passive: true }
  );

  onScroll();

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (frameId !== null) window.cancelAnimationFrame(frameId);
  };
}

/**
 * Detect which portfolio sections
 * visitors actually reach.
 */
function trackSections() {
  const sections =
    document.querySelectorAll(
      "main section[id]"
    );

  if (!("IntersectionObserver" in window)) {
    return () => {};
  }

  const observer =
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!viewedSections.has(entry.target.id)) {
              viewedSections.add(entry.target.id);
              capture("section_view", {
                section: entry.target.id,
              });
            }

            observer.unobserve(
              entry.target
            );
          }
        });
      },
      {
        // A tall projects section may never reach a 20% visible ratio on mobile.
        threshold: 0,
        rootMargin: "0px 0px -20% 0px",
      }
    );

  sections.forEach((section) => {
    if (!viewedSections.has(section.id)) observer.observe(section);
  });

  return () => observer.disconnect();
}

/**
 * Call from a React effect after the portfolio sections have mounted.
 * The SDK initializes once; each mount owns and cleans up its listeners.
 */
export function initPortfolioAnalytics() {
  if (!enabled) return;

  if (!initialized) {
    loadPostHog();
    initialized = true;
  }

  const cleanups = [trackClicks(), trackScroll(), trackSections()];
  return () => cleanups.forEach((cleanup) => cleanup());
}

/**
 * Private portfolio engagement events (PostHog).
 * Disabled until VITE_POSTHOG_PROJECT_TOKEN is set.
 * Disabled on localhost.
 */

const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;

const host =
  import.meta.env.VITE_POSTHOG_HOST ||
  "https://us.i.posthog.com";

const enabled = Boolean(
  token &&
  !token.startsWith("%") &&
  import.meta.env.PROD &&
  !navigator.doNotTrack?.includes("1")
);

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
  document.addEventListener(
    "click",
    (event) => {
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
    },
    { capture: true }
  );
}

/**
 * Record scrolling milestones.
 *
 * Each milestone is recorded once
 * per page load.
 */
function trackScroll() {
  const reached = new Set();

  let ticking = false;

  const milestones = [
    25,
    50,
    75,
    90,
    100,
  ];

  function update() {
    ticking = false;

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
        !reached.has(milestone)
      ) {
        reached.add(milestone);

        capture("scroll_milestone", {
          depth_percent: milestone,
        });
      }
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;

      window.requestAnimationFrame(update);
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
    return;
  }

  const observer =
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            capture("section_view", {
              section: entry.target.id,
            });

            observer.unobserve(
              entry.target
            );
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

  sections.forEach((section) => {
    observer.observe(section);
  });
}

/**
 * Initialize everything.
 */
export function initPortfolioAnalytics() {
  if (!enabled) return;

  loadPostHog();

  trackClicks();

  trackScroll();

  trackSections();
}
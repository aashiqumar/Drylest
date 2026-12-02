/**
 * Ultra-lightweight Motion & Scroll Chrome (Zero scroll-hijacking, native 120fps scroll)
 * - Smart hide-on-scroll-down / reveal-on-scroll-up masthead
 * - Mobile sticky booking bar visibility (shown below hero, hidden at #book & footer)
 * - Pure IntersectionObserver reveals (zero main-thread scroll scrub overhead)
 * - Strictly respects prefers-reduced-motion
 */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- 1. Contextual Masthead & Mobile Sticky Bar ----
  const masthead = document.getElementById("masthead");
  const mobileBar = document.getElementById("mobile-bar");
  const heroEl = document.getElementById("top");
  const bookEl = document.getElementById("book");
  const navEl = document.getElementById("nav");

  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateChrome() {
    const y = window.scrollY;
    const navOpen = navEl && navEl.classList.contains("is-open");

    if (masthead) {
      masthead.classList.toggle("is-scrolled", y > 40);
      if (!navOpen && y > 180 && y > lastScrollY + 6) {
        masthead.classList.add("is-hidden");
      } else if (y < lastScrollY - 4 || y <= 140) {
        masthead.classList.remove("is-hidden");
      }
    }

    if (mobileBar && heroEl && bookEl) {
      const heroBottom = heroEl.getBoundingClientRect().bottom;
      const bookRect = bookEl.getBoundingClientRect();
      const reachedBookOrFooter = bookRect.top < window.innerHeight * 0.85;
      const showBar = heroBottom < 140 && !reachedBookOrFooter && !navOpen;
      mobileBar.classList.toggle("is-visible", showBar);
    }

    lastScrollY = y;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateChrome);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateChrome();

  // ---- 2. Zero-Lag IntersectionObserver Editorial Reveals ----
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!revealEls.length) return;

  document.documentElement.classList.add("js-reveal-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
  );

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add("is-revealed");
    } else {
      observer.observe(el);
    }
  });
})();

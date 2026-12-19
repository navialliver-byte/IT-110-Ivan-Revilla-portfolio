/* ==========================================================================
   Ivan Jeff A. Revilla — Portfolio script
   Vanilla JavaScript, no libraries. Loaded with "defer", so the HTML is
   fully parsed before this file runs.
   ========================================================================== */

(function () {
  "use strict";

  /* Small helpers -------------------------------------------------------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Tells the CSS that JavaScript is running (used by the mobile menu).
  document.documentElement.classList.add("js");

  /* 1. Mobile navigation (hamburger menu) ------------------------------- */
  const menuToggle = $("#menu-toggle");
  const siteNav = $("#site-nav");

  function setMenu(open) {
    siteNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a link.
    $$(".nav-link", siteNav).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    // Close the menu with the Escape key and return focus to the button.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Close the menu when clicking outside the header.
    document.addEventListener("click", (event) => {
      if (siteNav.classList.contains("is-open") && !event.target.closest(".site-header")) {
        setMenu(false);
      }
    });

    // Reset the menu if the window grows back to desktop size.
    window.matchMedia("(min-width: 769px)").addEventListener("change", (event) => {
      if (event.matches) setMenu(false);
    });
  }

})();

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

  /* 2. Active navigation highlighting ----------------------------------- */
  const navLinks = $$(".nav-link");
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    // A section counts as "current" when it crosses the upper-middle of the screen.
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* 3. Back-to-top button ------------------------------------------------ */
  const backToTop = $("#back-to-top");

  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      // Move keyboard focus back to the start of the page.
      const brand = $(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* 4. Light / dark theme toggle (saved in localStorage) ---------------- */
  const THEME_KEY = "ivan-portfolio-theme";
  const themeToggle = $("#theme-toggle");
  const themeColorMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const next = theme === "dark" ? "light" : "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", "Switch to " + next + " mode");
      themeToggle.setAttribute("title", "Switch to " + next + " mode");
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#111113" : "#fafafa");
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // Storage can be blocked (for example in some private windows). The
      // theme still changes; it just will not be remembered.
    }
  }

  // theme-init.js already applied the saved theme; this syncs the button label.
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

})();

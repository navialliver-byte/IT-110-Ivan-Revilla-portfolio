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

})();

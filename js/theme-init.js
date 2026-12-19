/* Runs in <head> before the page is drawn, so the saved theme is applied
   immediately and the page does not flash the wrong colors. Dark is the
   default theme. */
(function () {
  "use strict";
  var theme = "dark";
  try {
    var saved = localStorage.getItem("ivan-portfolio-theme");
    if (saved === "light" || saved === "dark") theme = saved;
  } catch (error) {
    /* localStorage blocked: keep the default dark theme. */
  }
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.classList.add("js");
})();

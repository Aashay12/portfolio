(function () {
  "use strict";

  document.getElementById("current-year").textContent = new Date().getFullYear();

  var themeToggle = document.querySelector(".theme-toggle");
  var root = document.documentElement;
  var progressFill = document.querySelector(".scroll-progress-fill");
  var mobileView = window.matchMedia("(max-width: 767px)");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var progressPending = false;

  function updateScrollProgress() {
    var scrollable = root.scrollHeight - root.clientHeight;
    var progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressFill.style.transform = "scaleX(" + progress + ")";
    progressPending = false;
  }

  function scheduleScrollProgress() {
    if (!mobileView.matches || reducedMotion.matches || progressPending) return;
    progressPending = true;
    window.requestAnimationFrame(updateScrollProgress);
  }

  window.addEventListener("scroll", scheduleScrollProgress, { passive: true });
  window.addEventListener("resize", scheduleScrollProgress);
  window.addEventListener("load", scheduleScrollProgress);
  scheduleScrollProgress();

  function updateThemeButton() {
    themeToggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  }

  updateThemeButton();
  themeToggle.hidden = false;
  themeToggle.addEventListener("click", function () {
    var theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    updateThemeButton();
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  });

  document.querySelectorAll("#navigation .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (document.documentElement.classList.contains("nav-open")) {
        document.querySelector(".navbar-toggler").click();
      }
    });
  });
}());

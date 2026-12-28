(function () {
  "use strict";

  document.getElementById("current-year").textContent = new Date().getFullYear();

  var themeToggle = document.querySelector(".theme-toggle");
  var root = document.documentElement;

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

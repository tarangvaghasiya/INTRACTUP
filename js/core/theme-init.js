(function () {
  try {
    var saved = localStorage.getItem("interactup_theme_v2");
    document.documentElement.setAttribute("data-theme", saved === "dark" ? "dark" : "light");
  } catch (e) {}
})();

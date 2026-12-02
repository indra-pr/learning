/* Apply the saved or preferred colour theme before first paint. */
(function () {
  try {
    var t = localStorage.getItem("artex-theme");
    if (t !== "dark" && t !== "light") t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) { document.documentElement.setAttribute("data-theme", "light"); }
})();

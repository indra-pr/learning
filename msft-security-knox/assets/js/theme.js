/* Apply the saved or preferred colour theme before first paint. The key is <html data-store>-theme ("learning-theme"). */
(function () {
  var key = (document.documentElement.getAttribute("data-store") || "learning") + "-theme";
  try {
    var t = localStorage.getItem(key);
    if (t !== "dark" && t !== "light") t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) { document.documentElement.setAttribute("data-theme", "light"); }
})();

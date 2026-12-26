/* Day/Night theme: local time + system preference, with a manual toggle in localStorage.
   Loaded blocking in <head> so the first paint already matches the resolved theme. */
(function () {
  var KEY = "hm_theme";
  var DAY_START = 7;
  var DAY_END = 19;
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(mode) {
    try {
      if (mode === "auto") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, mode);
    } catch (e) {}
  }
  function systemDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function isNight() {
    var h = new Date().getHours();
    return h < DAY_START || h >= DAY_END;
  }
  function autoTheme() {
    if (systemDark()) return "dark";
    return isNight() ? "dark" : "light";
  }
  function resolve() {
    var s = stored();
    if (s === "light" || s === "dark") return s;
    return autoTheme();
  }
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", theme === "dark" ? "#0C0C10" : "#FFFFFF");
    document.querySelectorAll(".theme-btn").forEach(function (btn) {
      var next = theme === "dark" ? "day" : "night";
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", "Switch to " + next + " theme");
      btn.setAttribute("title", "Switch to " + next + " theme");
    });
  }

  apply(resolve());

  window.HMTheme = {
    resolve: resolve,
    apply: apply,
    stored: stored,
    set: function (mode) {
      if (mode === "light" || mode === "dark" || mode === "auto") save(mode);
      apply(resolve());
    },
    toggle: function () {
      save(resolve() === "dark" ? "light" : "dark");
      apply(resolve());
    }
  };

  function bind() {
    document.querySelectorAll(".theme-btn").forEach(function (btn) {
      if (btn.getAttribute("data-bound")) return;
      btn.setAttribute("data-bound", "1");
      btn.addEventListener("click", function () { window.HMTheme.toggle(); });
    });
    apply(resolve());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSys = function () { if (!stored() || stored() === "auto") apply(resolve()); };
    if (mq.addEventListener) mq.addEventListener("change", onSys);
    else if (mq.addListener) mq.addListener(onSys);
  }
  setInterval(function () {
    if (!stored() || stored() === "auto") apply(resolve());
  }, 60000);
})();

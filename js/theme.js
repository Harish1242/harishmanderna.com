/* System theme only. Colour tokens follow prefers-color-scheme in CSS, matching saarholdings.co.uk. */
(function () {
  var root = document.documentElement;
  function sync() {
    var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.style.colorScheme = dark ? "dark" : "light";
  }
  sync();
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", sync);
    else if (mq.addListener) mq.addListener(sync);
  }
})();

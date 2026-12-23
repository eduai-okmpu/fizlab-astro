/* A phone whose browser asks for the "desktop site" lays the page out about 980 px wide and shrinks it
   until nothing can be read or touched. Here the page is enlarged back to the real width of the screen:
   the root is zoomed, and the px of the media queries and the vw/vh of the styles are scaled to match. */
(function () {
  var root = document.documentElement, done = new WeakSet(), k = 1;
  function real() {
    var w = screen.width, v = window.visualViewport;
    if (v && v.scale < 0.95) w = Math.min(w, Math.round(innerWidth * v.scale));
    return w;
  }
  function walk(rules) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.media) r.media.mediaText = r.media.mediaText.replace(/([\d.]+)px/g, function (_, n) { return n * k + 'px'; });
      if (r.style && /\d(d|s|l)?v(w|h|min|max)\b/.test(r.style.cssText))
        r.style.cssText = r.style.cssText.replace(/([\d.]+)((?:d|s|l)?v(?:w|h|min|max))\b/g, function (_, n, u) { return n / k + u; });
      if (r.cssRules && r.cssRules.length) walk(r.cssRules);
    }
  }
  function sheets() {
    for (var i = 0; i < document.styleSheets.length; i++) {
      var s = document.styleSheets[i], rules = null;
      if (done.has(s)) continue;
      try { rules = s.cssRules; } catch (e) { continue; }
      if (rules) { done.add(s); walk(rules); }
    }
  }
  function pictures() {
    document.querySelectorAll('source[media]:not([data-fit])').forEach(function (e) { e.dataset.fit = 1; e.media = e.media.replace(/([\d.]+)px/g, function (_, n) { return n * k + 'px'; }); });
  }
  function start() {
    if (k !== 1) return;
    if (!matchMedia('(pointer:coarse)').matches && !('ontouchstart' in window && navigator.maxTouchPoints > 0)) return;
    var w = real();
    if (w > 760 || innerWidth < w * 1.15) return;
    k = innerWidth / w;
    root.style.zoom = k; root.dataset.fit = k;
    sheets(); pictures(); document.addEventListener('DOMContentLoaded', pictures);
    new MutationObserver(function () { sheets(); document.querySelectorAll('link[rel=stylesheet]').forEach(function (l) { l.addEventListener('load', sheets, { once: true }); }); }).observe(document.head, { childList: true });
  }
  start(); addEventListener('load', start);
  /* the phone was turned: the scale is worked out afresh */
  var o = screen.width; addEventListener('resize', function () { if (root.dataset.fit && screen.width !== o && Math.abs(screen.width - o) > 60) { o = screen.width; rescale(); } });
  function rescale() {
    var was = k, w = real(), now = Math.max(1, innerWidth / w), q = now / was;
    k = q; done = new WeakSet(); sheets(); k = now; root.style.zoom = now; root.dataset.fit = now;
  }
})();

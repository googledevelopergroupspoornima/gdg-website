// GDG on Campus preloader driver. Kept in an external file (instead of an
// inline <script> in index.html) so the site can run under a strict
// Content-Security-Policy with script-src 'self' — see public/_headers
// and SECURITY.md.
(function () {
  var pre = document.getElementById('gdg-preloader');
  if (!pre) return;

  var fill = document.getElementById('gdg-pre-fill');
  var start = performance.now();
  var MIN_MS = 3000; // let the full streak-and-swirl animation play out
  var finished = false;

  document.body.classList.add('gdg-preloading');

  // Lock the gradient to the viewport so the four Google colors
  // are revealed in proportion as the rail fills
  if (fill) {
    fill.style.backgroundSize = document.documentElement.clientWidth + 'px 100%';
  }

  function render(p) {
    if (fill) fill.style.width = p + '%';
  }

  // Ease toward 90% while the page loads, then complete on window load
  function tick(now) {
    var t = now - start;
    render(Math.min(90, (1 - Math.exp(-t / 900)) * 90));
    if (!finished) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  function finish() {
    if (finished) return;
    finished = true;
    var wait = Math.max(0, MIN_MS - (performance.now() - start));
    window.setTimeout(function () {
      render(100);
      window.setTimeout(function () {
        pre.classList.add('gdg-preloader--exit');
        document.body.classList.remove('gdg-preloading');
        window.setTimeout(function () {
          if (pre.parentNode) pre.parentNode.removeChild(pre);
        }, 700); // matches backdrop fade (0.12s delay + 0.5s)
      }, 240);
    }, wait);
  }

  if (document.readyState === 'complete') finish();
  else window.addEventListener('load', finish);

  // Safety net — a stalled asset must never trap visitors behind the preloader
  window.setTimeout(finish, 8000);
})();

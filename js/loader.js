(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var started = Date.now();
  var hidden = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var minMs = reduce ? 0 : 700;

  function hide() {
    if (hidden) return;
    hidden = true;
    var wait = Math.max(0, minMs - (Date.now() - started));
    window.setTimeout(function () {
      root.classList.remove('is-loading');
      root.classList.add('is-ready');
      var loader = document.querySelector('.site-loader');
      if (loader) loader.setAttribute('aria-hidden', 'true');
      if (document.body) document.body.removeAttribute('aria-busy');
    }, wait);
  }

  if (document.readyState === 'complete') hide();
  else window.addEventListener('load', hide);

  window.addEventListener('pageshow', function (event) {
    if (event.persisted) hide();
  });

  window.setTimeout(hide, 2600);
})();

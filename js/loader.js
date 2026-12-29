(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var hidden = false;
  var introDone = false;
  var pageReady = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var name = 'The Synergy Project';

  function loaderEl() {
    return document.querySelector('.site-loader');
  }

  function reveal() {
    if (hidden) return;
    hidden = true;
    root.classList.remove('is-loading');
    root.classList.add('is-ready');
    var loader = loaderEl();
    if (loader) loader.setAttribute('aria-hidden', 'true');
    if (document.body) document.body.removeAttribute('aria-busy');
  }

  function finishIntro() {
    if (introDone) return;
    introDone = true;
    if (pageReady) reveal();
  }

  function markPageReady() {
    pageReady = true;
    if (introDone || reduce) reveal();
  }

  function typeName(el, done) {
    var i = 0;
    var caret = document.createElement('span');
    caret.className = 'site-loader-caret';
    caret.textContent = '~';
    function tick() {
      if (i < name.length) {
        el.textContent = name.slice(0, i + 1);
        el.appendChild(caret);
        i += 1;
        window.setTimeout(tick, 52);
      } else {
        el.textContent = name;
        done();
      }
    }
    tick();
  }

  function flyLogo(done) {
    var loader = loaderEl();
    var img = loader && loader.querySelector('.site-loader-mark img');
    var target = document.querySelector('.nav-brand img');
    if (!loader || !img || !target) {
      done();
      return;
    }
    loader.classList.add('is-flying');
    img.style.animation = 'none';
    img.style.transform = 'none';
    void img.offsetWidth;
    var from = img.getBoundingClientRect();
    var to = target.getBoundingClientRect();
    var dx = to.left + to.width / 2 - (from.left + from.width / 2);
    var dy = to.top + to.height / 2 - (from.top + from.height / 2);
    var scale = to.width / from.width;
    img.style.transformOrigin = 'center center';
    img.style.transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
    img.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')';
    window.setTimeout(function () {
      root.classList.add('is-landed');
      done();
    }, 720);
  }

  function runIntro() {
    var loader = loaderEl();
    var typed = loader && loader.querySelector('.site-loader-typed');
    if (reduce || !loader || !typed) {
      finishIntro();
      return;
    }
    loader.classList.add('is-intro');
    window.setTimeout(function () {
      typeName(typed, function () {
        window.setTimeout(function () {
          loader.classList.add('is-named');
          window.setTimeout(function () {
            flyLogo(finishIntro);
          }, 300);
        }, 780);
      });
    }, 420);
  }

  function whenBody(fn) {
    if (document.body) fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  whenBody(runIntro);

  if (document.readyState === 'complete') markPageReady();
  else window.addEventListener('load', markPageReady);

  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      introDone = true;
      pageReady = true;
      reveal();
    }
  });

  window.setTimeout(function () {
    pageReady = true;
    introDone = true;
    reveal();
  }, 6000);
})();

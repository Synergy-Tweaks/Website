(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var MOTION_KEY = 'synergy-motion';
  var hidden = false;
  var introDone = false;
  var pageReady = false;
  var name = 'The Synergy Project';
  var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  function storedMotion() {
    try { return localStorage.getItem(MOTION_KEY); } catch (e) { return null; }
  }

  function motionReduced() {
    var stored = storedMotion();
    if (stored === 'off') return true;
    if (stored === 'on') return false;
    return reduceMq.matches;
  }

  function applyMotionClass() {
    root.classList.toggle('reduce-motion', motionReduced());
  }

  applyMotionClass();
  var reduce = motionReduced();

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

  function skipIntro() {
    var loader = loaderEl();
    var img = loader && loader.querySelector('.site-loader-mark img');
    if (img) {
      img.style.transition = 'none';
      img.style.transform = 'none';
      img.style.animation = 'none';
    }
    root.classList.add('is-landed');
    introDone = true;
    if (pageReady) reveal();
  }

  function syncToggles() {
    var on = !motionReduced();
    document.querySelectorAll('.motion-toggle').forEach(function (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function emitMotion() {
    document.dispatchEvent(new CustomEvent('synergy:motion', {
      detail: { reduced: motionReduced() }
    }));
  }

  function setMotion(on) {
    try { localStorage.setItem(MOTION_KEY, on ? 'on' : 'off'); } catch (e) {}
    applyMotionClass();
    reduce = motionReduced();
    syncToggles();
    emitMotion();
    if (reduce) skipIntro();
  }

  function typeName(el, done) {
    var i = 0;
    var caret = document.createElement('span');
    caret.className = 'site-loader-caret';
    caret.textContent = '~';
    function tick() {
      if (introDone || reduce) return;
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
    if (introDone || reduce || !loader || !img || !target) {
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
      if (introDone) return;
      root.classList.add('is-landed');
      done();
    }, 720);
  }

  function runIntro() {
    var loader = loaderEl();
    var typed = loader && loader.querySelector('.site-loader-typed');
    reduce = motionReduced();
    if (reduce || !loader || !typed) {
      skipIntro();
      return;
    }
    loader.classList.add('is-intro');
    window.setTimeout(function () {
      if (introDone || reduce) return;
      typeName(typed, function () {
        window.setTimeout(function () {
          if (introDone || reduce) return;
          loader.classList.add('is-named');
          window.setTimeout(function () {
            if (introDone || reduce) return;
            flyLogo(finishIntro);
          }, 300);
        }, 780);
      });
    }, 420);
  }

  function bindToggles() {
    syncToggles();
    document.querySelectorAll('.motion-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMotion(motionReduced());
      });
    });
  }

  function whenBody(fn) {
    if (document.body) fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  window.SynergyMotion = {
    reduced: motionReduced
  };

  whenBody(function () {
    bindToggles();
    runIntro();
  });

  if (document.readyState === 'complete') markPageReady();
  else window.addEventListener('load', markPageReady);

  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      introDone = true;
      pageReady = true;
      reveal();
    }
  });

  if (reduceMq.addEventListener) {
    reduceMq.addEventListener('change', function () {
      if (storedMotion() === 'on' || storedMotion() === 'off') return;
      applyMotionClass();
      reduce = motionReduced();
      syncToggles();
      emitMotion();
      if (reduce) skipIntro();
    });
  }

  window.setTimeout(function () {
    pageReady = true;
    introDone = true;
    reveal();
  }, 6000);
})();

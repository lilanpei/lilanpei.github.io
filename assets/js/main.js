// Highlight the nav link of the section currently in view.
(function () {
  var links = document.querySelectorAll('.site-nav a[href^="#"]');
  if (!('IntersectionObserver' in window) || !links.length) return;
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

  var visible = {};
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    var current = null;
    document.querySelectorAll('main section[id]').forEach(function (s) {
      if (!current && visible[s.id]) current = s.id;
    });
    links.forEach(function (a) { a.classList.remove('active'); });
    if (current && byId[current]) byId[current].classList.add('active');
  }, { rootMargin: '-112px 0px -55% 0px' }); // 112px: just below the header, also on phones, where it has two rows

  document.querySelectorAll('main section[id]').forEach(function (s) { observer.observe(s); });
})();

// When switching language, land on the same section of the other page.
(function () {
  document.querySelectorAll('.lang-switch a:not([aria-current])').forEach(function (a) {
    a.addEventListener('click', function () {
      var active = document.querySelector('.site-nav a.active');
      var hash = active ? active.getAttribute('href') : '';
      if (hash && hash !== '#about') a.href = a.href.split('#')[0] + hash;
    });
  });
})();

// The web fonts arrive after the page does, and the text then reflows. Until the reader moves, keep a
// direct link (#pub-…) in place while that happens. Smooth scrolling is switched on only afterwards.
(function () {
  var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var target = document.getElementById(location.hash.slice(1));
  var follow = !!target && !!nav && nav.type === 'navigate'; // not after a reload or "back"
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
    window.addEventListener(type, function () { follow = false; }, { once: true, passive: true });
  });
  function align() { // on every frame for half a second, because some browsers also correct the position themselves
    var end = performance.now() + 500;
    (function step() {
      if (!follow) return;
      target.scrollIntoView({ behavior: 'instant' });
      if (performance.now() < end) requestAnimationFrame(step);
    })();
  }
  function smooth() { document.documentElement.classList.add('smooth'); }
  window.addEventListener('load', function () {
    align();
    if (!document.fonts) { smooth(); return; }
    document.fonts.addEventListener('loadingdone', align);
    document.fonts.ready.then(function () { align(); smooth(); });
  });
})();

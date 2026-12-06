// Runs in <head>: show the loader only on the first page of a session.
(function () {
  var root = document.documentElement;
  try {
    if (sessionStorage.getItem('seen')) root.classList.add('no-loader');
    else sessionStorage.setItem('seen', '1');
  } catch (e) {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('no-loader');

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.menu-toggle');
    var links = document.querySelector('.nav-links');
    if (btn && links) {
      btn.addEventListener('click', function () {
        var open = links.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
      });
    }
    var loader = document.querySelector('.loader');
    if (loader) loader.addEventListener('animationend', function (e) {
      if (e.target === loader) loader.remove();
    });
  });
})();

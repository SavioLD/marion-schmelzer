/* Marion Schmelzer · Onepage Script */
(function () {
  'use strict';

  // Aktuelles Jahr im Footer
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile Burger-Menü
  var burger = document.getElementById('burger');
  var mobile = document.getElementById('topbarMobile');
  if (burger && mobile) {
    burger.addEventListener('click', function () {
      var open = mobile.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Beim Anker-Klick schließen
    mobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobile.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Topbar-Schatten beim Scrollen
  var topbar = document.getElementById('topbar');
  if (topbar) {
    var onScroll = function () {
      if (window.scrollY > 8) topbar.classList.add('is-scrolled');
      else topbar.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

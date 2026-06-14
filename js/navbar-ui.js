'use strict';

window.NAVBAR_UI = (() => {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');

  function toggleMenu() {
    if (!navToggle || !navMenu) return;

    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  }

  function closeMenu() {
    if (!navToggle || !navMenu) return;

    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Buka menu navigasi');
  }

  function init() {
    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', toggleMenu);
    navMenu.addEventListener('click', (event) => {
      if (event.target.matches('a')) closeMenu();
    });
  }

  return { init };
})();

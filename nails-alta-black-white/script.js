/* Алла Волкова — интерактив */
(function () {
  'use strict';

  /* ---------- Селекторы ---------- */
  const SELECTORS = {
    burger: '#burger',
    mobileMenu: '#mobileMenu',
  };

  /* ---------- Бургер-меню ---------- */
  const burger = document.querySelector(SELECTORS.burger);
  const mobileMenu = document.querySelector(SELECTORS.mobileMenu);

  function setMenu(open) {
    mobileMenu.hidden = !open;
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  burger.addEventListener('click', () => {
    setMenu(mobileMenu.hidden);
  });

  mobileMenu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.hidden) setMenu(false);
  });

  /* ---------- Баннер cookie ---------- */
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAccept');
  const COOKIE_KEY = 'av-cookie-ok';

  try {
    if (!localStorage.getItem(COOKIE_KEY)) banner.hidden = false;
  } catch (e) { /* localStorage недоступен */ }

  acceptBtn.addEventListener('click', () => {
    try { localStorage.setItem(COOKIE_KEY, '1'); } catch (e) { /* ignore */ }
    banner.hidden = true;
  });
})();

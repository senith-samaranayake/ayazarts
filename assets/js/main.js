(() => {
  'use strict';

  if (window.AOS) AOS.init({ once: true, duration: 650, offset: 80 });

  const nav = document.querySelector('#navbar');
  const toggle = document.querySelector('.mobile-nav-toggle');

  if (nav && toggle) {
    toggle.setAttribute('aria-expanded', 'false');
    if (toggle.tagName !== 'BUTTON') {
      toggle.setAttribute('role', 'button');
      toggle.setAttribute('tabindex', '0');
      toggle.setAttribute('aria-label', 'Open navigation');
    }

    const setMenuOpen = (open) => {
      nav.classList.toggle('navbar-mobile', open);
      toggle.classList.toggle('bi-list', !open);
      toggle.classList.toggle('bi-x', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('nav-open', open);
    };

    toggle.addEventListener('click', () => setMenuOpen(!nav.classList.contains('navbar-mobile')));
    toggle.addEventListener('keydown', (event) => {
      if (toggle.tagName !== 'BUTTON' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        setMenuOpen(!nav.classList.contains('navbar-mobile'));
      }
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    });
  }

  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const updateBackToTop = () => backToTop.classList.toggle('active', window.scrollY > 160);
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
  }

  if (window.Isotope) {
    const portfolio = document.querySelector('.portfolio-container');
    if (portfolio) {
      const isotope = new Isotope(portfolio, { itemSelector: '.portfolio-item', percentPosition: true });
      document.querySelectorAll('#portfolio-flters li').forEach((filter) => {
        filter.addEventListener('click', () => {
          document.querySelector('#portfolio-flters .filter-active')?.classList.remove('filter-active');
          filter.classList.add('filter-active');
          isotope.arrange({ filter: filter.dataset.filter });
        });
      });
    }
  }

  if (window.GLightbox && document.querySelector('.portfolio-lightbox')) {
    GLightbox({ selector: '.portfolio-lightbox' });
  }
  if (window.Swiper) {
    document.querySelectorAll('.portfolio-details-slider').forEach((slider) => {
      new Swiper(slider, { speed: 450, loop: slider.querySelectorAll('.swiper-slide').length > 1, pagination: { el: slider.querySelector('.swiper-pagination'), clickable: true } });
    });
    document.querySelectorAll('.testimonials-slider').forEach((slider) => {
      new Swiper(slider, { speed: 600, loop: true, slidesPerView: 1, pagination: { el: slider.querySelector('.swiper-pagination'), clickable: true }, breakpoints: { 720: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } } });
    });
  }

  document.querySelectorAll('.progress-bar[aria-valuenow]').forEach((bar) => {
    bar.style.width = `${bar.getAttribute('aria-valuenow')}%`;
  });

  document.querySelector('#footer .copyright span')?.replaceChildren('Ayaz Ekici');
})();

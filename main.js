(() => {
  const header = document.querySelector('#site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 28);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    mobileNav.hidden = open;
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileNav.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  }));

  document.querySelectorAll('.search-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.search-tab').forEach(button => {
      const active = button === tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }));
  const searchForm = document.querySelector('#property-search');
  const feedback = document.querySelector('#search-feedback');
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const area = new FormData(searchForm).get('location');
    const mode = document.querySelector('.search-tab.is-active').textContent.trim();
    feedback.textContent = `Your ${mode.toLowerCase()} search for ${area} is ready. Contact AQUA for current availability.`;
    feedback.classList.add('show');
    window.setTimeout(() => feedback.classList.remove('show'), 4500);
  });

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.13, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
  } else {
    document.querySelectorAll('.reveal').forEach(item => item.classList.add('is-visible'));
  }

  if (!reducedMotion && !coarsePointer) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const rx = (0.5 - y) * 3.2;
        const ry = (x - 0.5) * 3.6;
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    const hero = document.querySelector('.hero');
    const heroPhoto = document.querySelector('.hero-photo');
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      const dx = (event.clientX - bounds.left) / bounds.width - .5;
      const dy = (event.clientY - bounds.top) / bounds.height - .5;
      heroPhoto.style.transform = `scale(1.055) translate3d(${dx * -7}px, ${dy * -5}px, 0)`;
    });
    hero.addEventListener('pointerleave', () => { heroPhoto.style.transform = ''; });
  }
})();

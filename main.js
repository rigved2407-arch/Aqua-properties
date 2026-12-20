(() => {
  const header = document.querySelector('#site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');
  const progressFill = document.querySelector('.scroll-meter span');
  let scrollQueued = false;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const paintScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    header.classList.toggle('is-scrolled', scrollY > 28);
    if (progressFill) progressFill.style.transform = `scaleX(${scrollY / maxScroll})`;

    if (!reducedMotion) {
      const hero = document.querySelector('.hero');
      const heroPhoto = document.querySelector('.hero-photo');
      const heroContent = document.querySelector('.hero-content');
      const searchPanel = document.querySelector('.search-panel');
      const vh = window.innerHeight || 1;
      const heroProgress = clamp(scrollY / (vh * 1.05), 0, 1);
      heroPhoto.style.setProperty('--hero-depth', heroProgress.toFixed(3));
      heroContent.style.setProperty('--hero-depth', heroProgress.toFixed(3));
      searchPanel.style.setProperty('--hero-depth', heroProgress.toFixed(3));

      document.querySelectorAll('.parallax-image').forEach(image => {
        const rect = image.parentElement.getBoundingClientRect();
        const progress = clamp((vh * .5 - rect.top - rect.height * .5) / (vh + rect.height), -0.5, 0.5);
        image.style.setProperty('--image-drift', `${(progress * -74).toFixed(1)}px`);
      });
      const serviceImage = document.querySelector('.service-image');
      const serviceRect = serviceImage.parentElement.getBoundingClientRect();
      const serviceProgress = clamp((vh * .5 - serviceRect.top - serviceRect.height * .5) / (vh + serviceRect.height), -0.5, 0.5);
      serviceImage.style.setProperty('--service-depth', `${(serviceProgress * -68).toFixed(1)}px`);
    }
    scrollQueued = false;
  };
  const onScroll = () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(paintScroll);
    }
  };
  paintScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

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

  const setSearchMode = mode => {
    document.querySelectorAll('.search-tab').forEach(button => {
      const active = button.textContent.trim().toLowerCase() === mode.toLowerCase();
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };
  document.querySelectorAll('.search-tab').forEach(tab => tab.addEventListener('click', () => setSearchMode(tab.textContent.trim())));
  document.querySelectorAll('a[data-mode]').forEach(link => link.addEventListener('click', () => setSearchMode(link.dataset.mode)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileNav.hidden) {
      mobileNav.hidden = true;
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      menuButton.focus();
    }
  });

  const searchForm = document.querySelector('#property-search');
  const feedback = document.querySelector('#search-feedback');
  const feedbackCopy = document.querySelector('#search-feedback-copy');
  const whatsappLink = document.querySelector('#search-whatsapp-link');
  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(searchForm);
    const mode = document.querySelector('.search-tab.is-active').textContent.trim();
    const details = [
      `I am looking to ${mode.toLowerCase()} a property in Dubai.`,
      `Location: ${data.get('location')}.`,
      `Type: ${data.get('type')}.`,
      `Bedrooms: ${data.get('bedrooms')}.`,
      `Bathrooms: ${data.get('bathrooms')}.`,
      `Budget: ${data.get('budget')} AED.`
    ].join(' ');
    whatsappLink.href = `https://wa.me/971565017690?text=${encodeURIComponent(`Hello AQUA Properties, ${details}`)}`;
    feedbackCopy.textContent = 'Your criteria are ready. Continue to WhatsApp to ask AQUA about current availability; nothing is sent automatically.';
    feedback.classList.add('show');
  });

  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.13, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));
  } else {
    document.querySelectorAll('.reveal').forEach(item => item.classList.add('is-visible'));
  }

  if (!reducedMotion && !coarsePointer) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1200px) rotateX(${((0.5 - y) * 5.5).toFixed(2)}deg) rotateY(${((x - 0.5) * 6.5).toFixed(2)}deg) translateZ(8px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    const hero = document.querySelector('.hero');
    const heroPhoto = document.querySelector('.hero-photo');
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      const dx = (event.clientX - bounds.left) / bounds.width - .5;
      const dy = (event.clientY - bounds.top) / bounds.height - .5;
      heroPhoto.style.setProperty('--pointer-x', `${(dx * -12).toFixed(1)}px`);
      heroPhoto.style.setProperty('--pointer-y', `${(dy * -9).toFixed(1)}px`);
    });
    hero.addEventListener('pointerleave', () => {
      heroPhoto.style.setProperty('--pointer-x', '0px');
      heroPhoto.style.setProperty('--pointer-y', '0px');
    });
  }
})();

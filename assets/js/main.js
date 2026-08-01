document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const cursor = document.querySelector('.cursor');
  const cursorGlow = document.querySelector('.cursor-glow');
  const loader = document.querySelector('.loader');
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  const backToTop = document.querySelector('.back-to-top');
  const progressBar = document.querySelector('.scroll-progress');
  const navLinks = document.querySelectorAll('.site-nav a[data-scroll]');
  const sections = [...document.querySelectorAll('main section[id]')];
  const filterButtons = document.querySelectorAll('.filter-chip');
  const searchInput = document.getElementById('projectSearch');
  const projectCards = [...document.querySelectorAll('.project-card')];
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const copyEmail = document.querySelector('[data-copy-email]');
  const rippleTargets = document.querySelectorAll('.btn, .filter-chip, .contact-card, .project-card__actions a');

  window.addEventListener('load', () => {
    loader?.classList.add('is-hidden');
    body.classList.add('loaded');
    setTimeout(() => loader?.remove(), 700);
  });

  const moveCursor = (event) => {
    const x = event.clientX;
    const y = event.clientY;
    cursor?.style.setProperty('transform', `translate(${x}px, ${y}px)`);
    cursorGlow?.style.setProperty('transform', `translate(${x}px, ${y}px)`);
  };

  window.addEventListener('mousemove', moveCursor);
  window.addEventListener('mouseout', () => {
    cursor?.classList.add('is-hidden');
    cursorGlow?.classList.add('is-hidden');
  });
  window.addEventListener('mouseover', () => {
    cursor?.classList.remove('is-hidden');
    cursorGlow?.classList.remove('is-hidden');
  });

  document.querySelectorAll('a, button, input, textarea, .project-card, .skill-card, .contact-card').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      cursorGlow?.classList.add('is-active');
      cursorGlow?.style.setProperty('width', '48px');
      cursorGlow?.style.setProperty('height', '48px');
    });
    element.addEventListener('mouseleave', () => {
      cursorGlow?.classList.remove('is-active');
      cursorGlow?.style.setProperty('width', '34px');
      cursorGlow?.style.setProperty('height', '34px');
    });
  });

  navToggle?.addEventListener('click', () => {
    const isOpen = siteNav?.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      siteNav?.classList.remove('is-open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = height > 0 ? scrollTop / height : 0;
    progressBar?.style.setProperty('transform', `scaleX(${ratio})`);
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const setActiveNav = () => {
    const scrollY = window.scrollY + 130;
    let current = 'hero';
    sections.forEach((section) => {
      if (scrollY >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('is-active', isActive);
    });
  };

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('is-visible', window.scrollY > 600);
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const createRipple = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    ripple.className = 'ripple';
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  };

  rippleTargets.forEach((target) => target.addEventListener('click', createRipple));

  let activeFilter = 'all';
  const applyFilters = () => {
    const term = searchInput?.value.toLowerCase() || '';
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const title = card.dataset.title || '';
      const tags = card.dataset.tags || '';
      const matchesFilter = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = title.includes(term) || tags.includes(term);
      card.style.display = matchesFilter && matchesSearch ? 'block' : 'none';
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((chip) => chip.classList.remove('is-active'));
      button.classList.add('is-active');
      activeFilter = button.dataset.filter || 'all';
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', applyFilters);

  document.querySelectorAll('.project-card__image img').forEach((image) => {
    image.addEventListener('click', () => {
      lightboxImage.src = image.src;
      lightbox?.classList.add('is-open');
      lightbox?.setAttribute('aria-hidden', 'false');
      body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox?.classList.remove('is-open');
    lightbox?.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
  };

  document.querySelector('.lightbox__close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', closeLightbox);

  copyEmail?.addEventListener('click', async (event) => {
    event.preventDefault();
    const email = copyEmail.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      const original = copyEmail.textContent;
      copyEmail.textContent = 'Copied!';
      setTimeout(() => {
        copyEmail.textContent = original;
      }, 1100);
    } catch (error) {
      console.error('Clipboard error:', error);
    }
  });
});

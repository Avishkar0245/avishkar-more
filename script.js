(() => {
  'use strict';

  const EMAIL = 'moreavishkar22@gmail.com';
  const WHATSAPP_NUMBER = '919373510245';

  // Footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header border/shadow on scroll
  const header = document.getElementById('siteHeader');
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const closeNav = () => {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    const icon = navToggle.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-bars';
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (event) => {
      if (!navLinks.classList.contains('open')) return;
      if (!navLinks.contains(event.target) && !navToggle.contains(event.target)) {
        closeNav();
      }
    });
  }

  // Active nav link highlighting
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links .nav-link');

  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Subtle scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Project category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category || '';
        const shouldShow = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  };

  // Copy email button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast('Email copied to clipboard');
      } catch {
        const temp = document.createElement('textarea');
        temp.value = EMAIL;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('Email copied to clipboard');
      }
    });
  }

  // Contact form -> pre-filled WhatsApp or Email (no backend needed)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const submitter = event.submitter;
      const channel = submitter?.dataset?.channel || 'whatsapp';

      const name = document.getElementById('senderName')?.value.trim() || '';
      const subject = document.getElementById('senderSubject')?.value.trim() || '';
      const message = document.getElementById('senderMessage')?.value.trim() || '';

      if (!name || !subject || !message) {
        if (formFeedback) {
          formFeedback.textContent = 'Please fill in your name, subject, and message.';
        }
        return;
      }

      if (formFeedback) formFeedback.textContent = '';

      if (channel === 'email') {
        const mailtoUrl =
          `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
          `&body=${encodeURIComponent(`Hi Avishkar,\n\n${message}\n\nRegards,\n${name}`)}`;
        window.location.href = mailtoUrl;
        showToast('Opening your email app...');
      } else {
        const text = `Hi Avishkar,\n\nSubject: ${subject}\n\n${message}\n\n— ${name}`;
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('Opening WhatsApp...');
      }
    });
  }
})();

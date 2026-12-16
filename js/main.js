/**
 * ==========================================================================
 * CHAVEZ CONSTRUCTION INC — Interactive Behaviors & Scroll Animations
 * ==========================================================================
 */

(function () {
  const DATA = window.CHAVEZ_DATA || {};

  /* ---------- 1. Preloader ---------- */
  function initPreloader() {
    const preloader = document.getElementById('site-preloader');
    if (!preloader) return;

    const forcePreview = new URLSearchParams(window.location.search).get('preloader') === '1';
    const alreadyShown = sessionStorage.getItem('chavez_preloaded') === '1';

    if (alreadyShown && !forcePreview) {
      preloader.classList.add('is-hidden');
      return;
    }

    sessionStorage.setItem('chavez_preloaded', '1');
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');
    }, 850);
  }

  /* ---------- 2. Navbar Scroll State & Top Progress Bar ---------- */
  function initScrollChrome() {
    const navbar = document.getElementById('site-navbar');
    const progressBar = document.getElementById('scroll-progress-bar');
    if (!navbar && !progressBar) return;

    let ticking = false;
    function updateScroll() {
      const y = window.scrollY || window.pageYOffset || 0;
      if (navbar && navbar.classList.contains('navbar--transparent')) {
        navbar.classList.toggle('is-scrolled', y > 40);
      }
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    updateScroll();
  }

  /* ---------- 3. Desktop Dropdown & Mobile Drawer ---------- */
  function initNavigation() {
    const dropdowns = document.querySelectorAll('[data-dropdown]');
    dropdowns.forEach(dd => {
      const toggle = dd.querySelector('.nav-dropdown__toggle');
      if (!toggle) return;
      toggle.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const open = dd.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    });

    document.addEventListener('click', e => {
      dropdowns.forEach(dd => {
        if (!dd.contains(e.target)) {
          dd.classList.remove('is-open');
          const t = dd.querySelector('.nav-dropdown__toggle');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    });

    const navbar = document.getElementById('site-navbar');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      function setDrawer(open) {
        menuBtn.classList.toggle('is-open', open);
        drawer.classList.toggle('is-open', open);
        if (navbar) navbar.classList.toggle('is-drawer-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        drawer.setAttribute('aria-hidden', String(!open));
        document.body.style.overflow = open ? 'hidden' : '';
      }

      menuBtn.addEventListener('click', () => {
        setDrawer(!drawer.classList.contains('is-open'));
      });

      drawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setDrawer(false));
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawer(false);
        }
      });
    }

    document.querySelectorAll('[data-mobile-sub-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.parentElement.nextElementSibling;
        if (!sub) return;
        const open = sub.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ---------- 4. Our Services Interactive Tabs (Homepage) ---------- */
  function initServicesTabs() {
    const container = document.querySelector('[data-services-tabs]');
    if (!container) return;

    const tabs = Array.from(container.querySelectorAll('[data-service-tab]'));
    const photos = Array.from(container.querySelectorAll('[data-service-photo]'));

    function activate(idx) {
      tabs.forEach((tab, i) => {
        const active = i === idx;
        tab.classList.toggle('is-active', active);
        const btn = tab.querySelector('.services-tab-header');
        if (btn) btn.setAttribute('aria-expanded', String(active));
      });
      photos.forEach((img, i) => {
        img.classList.toggle('is-active', i === idx);
      });
    }

    tabs.forEach((tab, idx) => {
      const btn = tab.querySelector('.services-tab-header');
      if (btn) {
        btn.addEventListener('click', () => activate(idx));
      }
    });
  }

  /* ---------- 5. Process Sticky Scrollytelling Timeline ---------- */
  function initProcessTimeline() {
    const section = document.querySelector('[data-process-timeline]');
    if (!section) return;

    const fill = section.querySelector('.process-timeline-fill');
    const nodes = Array.from(section.querySelectorAll('.process-node'));
    const steps = Array.from(section.querySelectorAll('.process-step-row'));
    if (!steps.length || !nodes.length || !fill) return;

    let ticking = false;
    function updateTimeline() {
      const triggerLine = window.innerHeight * 0.48;
      let activeIdx = 0;

      steps.forEach((step, idx) => {
        const rect = step.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          activeIdx = idx;
        }
      });

      nodes.forEach((node, idx) => {
        node.classList.toggle('is-active', idx === activeIdx);
        node.classList.toggle('is-passed', idx < activeIdx);
      });

      const pct = steps.length > 1 ? (activeIdx / (steps.length - 1)) * 100 : 0;
      fill.style.width = `${pct}%`;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateTimeline);
      }
    }, { passive: true });
    updateTimeline();
  }

  /* ---------- 6. Testimonials Crossfade Carousel ---------- */
  function initTestimonials() {
    const wrap = document.querySelector('[data-testimonials]');
    if (!wrap) return;

    const slides = Array.from(wrap.querySelectorAll('.testimonial-slide'));
    const photos = Array.from(wrap.querySelectorAll('.testimonial-photo-wrap img'));
    const prevBtn = wrap.querySelector('[data-testimonial-prev]');
    const nextBtn = wrap.querySelector('[data-testimonial-next]');
    const counter = wrap.querySelector('[data-testimonial-counter]');
    if (!slides.length) return;

    let current = 0;
    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
      photos.forEach((p, i) => p.classList.toggle('is-active', i === current));
      if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
    }

    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));
    show(0);
  }

  /* ---------- 7. FAQ Accordions ---------- */
  function initFaqAccordions() {
    const items = document.querySelectorAll('.faq-item:not(.faq-item--static-open)');
    items.forEach(item => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* ---------- 8. Portfolio Category Filter ---------- */
  function initPortfolioFilter() {
    const grid = document.getElementById('portfolio-grid');
    const filterButtons = Array.from(document.querySelectorAll('[data-filter-category]'));
    if (!grid || !filterButtons.length) return;

    const cards = Array.from(grid.querySelectorAll('[data-category]'));

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter-category');
        filterButtons.forEach(b => b.classList.toggle('is-active', b === btn));
        cards.forEach(card => {
          const match = cat === 'All' || card.getAttribute('data-category') === cat;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ---------- 9. Lightbox Modal ---------- */
  function initLightbox() {
    const modal = document.getElementById('project-lightbox');
    if (!modal) return;

    const imgEl = modal.querySelector('.lightbox__img');
    const counterEl = modal.querySelector('.lightbox__counter');
    const thumbsEl = modal.querySelector('.lightbox__thumbs');
    const closeBtn = modal.querySelector('.lightbox__close');
    const prevBtn = modal.querySelector('.lightbox__arrow--prev');
    const nextBtn = modal.querySelector('.lightbox__arrow--next');

    let images = [];
    let current = 0;

    function render() {
      if (!images.length) return;
      imgEl.src = images[current];
      counterEl.textContent = `${current + 1} / ${images.length}`;
      if (thumbsEl) {
        Array.from(thumbsEl.children).forEach((t, i) => {
          t.classList.toggle('is-active', i === current);
        });
      }
    }

    function open(list, index) {
      images = list;
      current = index || 0;
      if (thumbsEl) {
        thumbsEl.innerHTML = images.map((src, i) =>
          `<img src="${src}" alt="Thumbnail ${i + 1}" class="lightbox__thumb ${i === current ? 'is-active' : ''}" data-thumb-idx="${i}">`
        ).join('');
        thumbsEl.querySelectorAll('[data-thumb-idx]').forEach(t => {
          t.addEventListener('click', () => {
            current = Number(t.getAttribute('data-thumb-idx'));
            render();
          });
        });
      }
      render();
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => { current = (current - 1 + images.length) % images.length; render(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { current = (current + 1) % images.length; render(); });

    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.classList.contains('lightbox__stage')) {
        close();
      }
    });

    document.addEventListener('keydown', e => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') { current = (current - 1 + images.length) % images.length; render(); }
      if (e.key === 'ArrowRight') { current = (current + 1) % images.length; render(); }
    });

    window.ChavezLightboxOpen = open;
  }

  /* ---------- 10. SplitText Quote Band & Scroll Reveal ---------- */
  function initReveals() {
    // SplitText word animation on Leadership Quote bands
    document.querySelectorAll('[data-split-quote]').forEach(band => {
      const p = band.querySelector('.quote-band__text');
      if (!p) return;
      const words = p.textContent.trim().split(/\s+/);
      p.innerHTML = words.map((w, idx) =>
        `<span class="split-word" style="transition-delay:${Math.min(idx * 28, 700)}ms">${w}</span>`
      ).join(' ');
    });

    const revealEls = document.querySelectorAll('[data-reveal], [data-split-quote]');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  /* ---------- 11. Lead Forms Validation & Demo Confirmation ---------- */
  function initForms() {
    document.querySelectorAll('[data-lead-form]').forEach(form => {
      const feedback = form.querySelector('[data-form-feedback]');
      form.addEventListener('submit', async e => {
        e.preventDefault();
        if (!feedback) return;

        const invalid = Array.from(form.querySelectorAll('[required]')).filter(el => !String(el.value || '').trim());
        if (invalid.length) {
          invalid[0].focus();
          feedback.className = 'form-feedback form-feedback--error is-visible';
          feedback.textContent = 'Please fill out all required fields marked with * before submitting.';
          return;
        }

        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
          emailInput.focus();
          feedback.className = 'form-feedback form-feedback--error is-visible';
          feedback.textContent = 'Please enter a valid email address.';
          return;
        }

        const formData = new FormData(form);
        const endpoint = DATA.business && DATA.business.formEndpoint;

        if (endpoint) {
          try {
            const resp = await fetch(endpoint, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
            if (!resp.ok) throw new Error('Submission error');
          } catch (err) {
            feedback.className = 'form-feedback form-feedback--error is-visible';
            feedback.textContent = `Unable to submit online right now. Please call us directly at ${(DATA.business && DATA.business.phoneParens) || '(630) 946-9022'}.`;
            return;
          }
        }

        const firstName = formData.get('firstName') || 'there';
        const projType = formData.get('projectType') || 'your project';
        feedback.className = 'form-feedback is-visible';
        feedback.innerHTML = `<strong>Thank you, ${String(firstName).replace(/[<>&]/g, '')}!</strong> Your inquiry for <em>${String(projType).replace(/[<>&]/g, '')}</em> has been recorded in this preview template. For immediate assistance, call Chavez Construction Inc at <a href="${(DATA.business && DATA.business.phoneHref) || 'tel:+16309469022'}" style="text-decoration:underline;font-weight:600;">${(DATA.business && DATA.business.phoneParens) || '(630) 946-9022'}</a>.`;
        form.reset();
      });
    });
  }

  /* ---------- Init All ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initScrollChrome();
    initNavigation();
    initServicesTabs();
    initProcessTimeline();
    initTestimonials();
    initFaqAccordions();
    initPortfolioFilter();
    initLightbox();
    initReveals();
    initForms();
  });
})();

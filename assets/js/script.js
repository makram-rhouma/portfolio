/**
 * script.js — Makram Ben Rhouma portfolio
 * Handles navigation, scroll spy, reveals, counters, filters, modals, form, and UI behaviors.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* Header / nav */
  var header = qs('[data-header]');
  var navToggle = qs('[data-nav-toggle]');
  var navMenu = qs('[data-nav-menu]');
  var navLinks = qsa('[data-nav-link]');

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    body.classList.remove('menu-open');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      body.classList.toggle('menu-open', open);
    });
    navLinks.forEach(function (l) { l.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (e) {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  window.addEventListener('scroll', setHeaderState, { passive: true });
  setHeaderState();

  /* Scroll progress */
  var progress = qs('[data-scroll-progress]');
  function updateProgress() {
    if (!progress) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progress.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* Back to top */
  var backTop = qs('[data-back-to-top]');
  function updateBackTop() {
    if (!backTop) return;
    backTop.classList.toggle('visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', updateBackTop, { passive: true });
  if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  /* Smooth scroll for in-page anchors */
  qsa('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = qs(id);
      if (!target) return;
      e.preventDefault();
      var offset = (header ? header.offsetHeight : 0) + 16;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      history.pushState(null, '', id);
    });
  });

  /* Scroll spy */
  var sections = qsa('section[id]');
  var spyObserver = null;
  var bottomNavLinks = qsa('[data-bottom-nav-link]');
  function setActiveLink(id) {
    navLinks.forEach(function (l) {
      var active = l.getAttribute('data-section') === id;
      l.classList.toggle('active', active);
      if (active) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    bottomNavLinks.forEach(function (l) {
      var active = l.getAttribute('data-section') === id;
      l.classList.toggle('active', active);
      if (active) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
    sections.forEach(function (s) { spyObserver.observe(s); });
  }

  /* Reveal animations */
  var reveals = qsa('[data-reveal]');
  if (reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('revealed'); });
  } else if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* Counters - HTML already has final values; animate from 0 when visible */
  var counters = qsa('[data-counter]');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-counter'), 10) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }
    var duration = 1400;
    var start = 0;
    var startTime = null;
    el.textContent = '0';
    function step(ts) {
      if (!startTime) startTime = ts;
      var p = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.floor(eased * (target - start) + start));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = String(target);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var counterObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { counterObs.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-counter'); });
  }

  /* Portfolio filters */
  var filterBtns = qsa('[data-filter]');
  function getProjectCards() { return qsa('[data-project-card]'); }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      getProjectCards().forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* Modals */
  var projectModal = qs('[data-project-modal]');
  var blogModal = qs('[data-blog-modal]');
  var lastFocus = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('modal-open');
    var close = modal.querySelector('[data-modal-close]');
    if (close) close.focus();
  }
  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!qsa('.modal.open').length) body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  qsa('[data-modal-close]').forEach(function (el) {
    el.addEventListener('click', function () { closeModal(el.closest('.modal')); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') qsa('.modal.open').forEach(closeModal);
  });

  /* Project modal */
  function getI18n() { return window.i18n; }

  function openProject(id) {
    var i18n = getI18n();
    var t = i18n ? i18n.t : function (k, f) { return f || k; };
    var lang = i18n ? i18n.getLanguage() : 'fr';
    var data = (i18n && i18n.translations && i18n.translations[lang] && i18n.translations[lang].projects && i18n.translations[lang].projects[id]) || {};
    var fallback = (i18n && i18n.translations && i18n.translations.fr && i18n.translations.fr.projects && i18n.translations.fr.projects[id]) || {};
    function val(k) { return data[k] !== undefined ? data[k] : fallback[k]; }

    var card = qs('[data-project-id="' + id + '"]');
    var imgEl = card ? card.querySelector('.project-media img') : null;
    var coverEl = card ? card.querySelector('.project-cover') : null;
    var media = qs('[data-modal-media]', projectModal);
    var kicker = qs('[data-modal-kicker]', projectModal);
    var title = qs('[data-modal-title]', projectModal);
    var desc = qs('[data-modal-desc]', projectModal);
    var role = qs('[data-modal-role]', projectModal);
    var stack = qs('[data-modal-stack]', projectModal);
    var highlights = qs('[data-modal-highlights]', projectModal);
    var actions = qs('[data-modal-actions]', projectModal);

    if (media) {
      media.innerHTML = '';
      if (imgEl) {
        var img = document.createElement('img');
        img.src = imgEl.getAttribute('src');
        img.alt = imgEl.getAttribute('alt') || '';
        img.loading = 'lazy';
        media.appendChild(img);
      } else if (coverEl) {
        var clone = coverEl.cloneNode(true);
        clone.style.minHeight = '280px';
        media.appendChild(clone);
      }
    }
    if (kicker) kicker.textContent = val('category') || '';
    var cardTitle = card ? (card.querySelector('.project-title') ? card.querySelector('.project-title').textContent : id) : id;
    if (title) title.textContent = cardTitle;
    if (desc) desc.textContent = val('description') || '';
    if (role) role.textContent = val('role') || '';
    if (stack) {
      stack.innerHTML = '';
      var stackArr = val('stack') || [];
      stackArr.forEach(function (s) { var sp = document.createElement('span'); sp.className = 'tag'; sp.textContent = s; stack.appendChild(sp); });
    }
    if (highlights) {
      highlights.innerHTML = '';
      var hl = val('highlights') || [];
      hl.forEach(function (h) { var li = document.createElement('li'); li.textContent = h; highlights.appendChild(li); });
    }
    if (actions) {
      actions.innerHTML = '';
      var link = val('link');
      if (link) {
        var a = document.createElement('a');
        a.className = 'btn btn-primary btn-sm';
        a.href = link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.innerHTML = '<span>' + (lang === 'fr' ? 'Visiter le site' : lang === 'de' ? 'Website besuchen' : 'Visit site') + '</span><ion-icon name="open-outline"></ion-icon>';
        actions.appendChild(a);
      }
    }
    openModal(projectModal);
  }

  // Project card bindings handled by delegation below.

  /* Blog modal */
  qsa('[data-blog-item]').forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      var img = item.querySelector('[data-blog-img]');
      var title = item.querySelector('[data-blog-title]');
      var content = item.querySelector('[data-blog-content]');
      var date = item.querySelector('[data-blog-date]');
      var cat = item.querySelector('.blog-cat-badge');
      var media = qs('[data-blog-modal-media]', blogModal);
      var meta = qs('[data-blog-modal-meta]', blogModal);
      var ttl = qs('[data-blog-modal-title]', blogModal);
      var bodyEl = qs('[data-blog-modal-content]', blogModal);
      if (media) { media.innerHTML = ''; if (img) { var im = document.createElement('img'); im.src = img.src; im.alt = img.alt || ''; media.appendChild(im); } }
      if (meta) meta.textContent = (cat ? cat.textContent : '') + (date ? ' · ' + date.textContent : '');
      if (ttl) ttl.textContent = title ? title.textContent : '';
      if (bodyEl) bodyEl.innerHTML = content ? content.innerHTML : '';
      openModal(blogModal);
    });
  });

  /* Contact form */
  var form = qs('[data-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = qs('[data-form-status]', form);
      var btn = qs('[data-form-btn]', form);
      var i18n = getI18n();
      var t = i18n ? i18n.t : function (k, f) { return f || k; };
      if (!form.checkValidity()) {
        form.reportValidity();
        if (status) { status.textContent = t('actions.error'); status.className = 'form-status error'; }
        return;
      }
      var data = new FormData(form);
      if (btn) { btn.disabled = true; btn.querySelector('span').textContent = t('actions.sending'); }
      if (status) { status.textContent = ''; status.className = 'form-status'; }
      fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            if (status) { status.textContent = t('actions.sent'); status.className = 'form-status success'; }
          } else { throw new Error('fail'); }
        })
        .catch(function () {
          if (status) { status.textContent = t('actions.error'); status.className = 'form-status error'; }
        })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.querySelector('span').textContent = t('actions.send'); }
        });
    });
  }

  /* Year */
  var yearEl = qs('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Re-render on language change for open modals */
  document.addEventListener('languageChanged', function () {
    // update active nav label etc handled by i18n; refresh modal if open
    var openProjectModal = projectModal && projectModal.classList.contains('open');
    if (openProjectModal) {
      var titleEl = qs('[data-modal-title]', projectModal);
      // find id by matching title? easier to store current
    }
  });

  // Store current project id for language refresh
  var currentProjectId = null;
  var _openProject = openProject;
  openProject = function (id) { currentProjectId = id; _openProject(id); };
  // Event delegation for project cards (survives DOM changes)
  var projectsGrid = qs('[data-projects-grid]');
  if (projectsGrid) {
    projectsGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-project]');
      if (btn) { e.preventDefault(); e.stopPropagation(); openProject(btn.getAttribute('data-open-project')); return; }
      var card = e.target.closest('[data-project-card]');
      if (card && !e.target.closest('a')) { var id = card.getAttribute('data-project-id'); if (id) openProject(id); }
    });
    projectsGrid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var card = e.target.closest('[data-project-card]');
      if (card) { var id = card.getAttribute('data-project-id'); if (id) openProject(id); }
    });
  }
  qsa('[data-project-card]').forEach(function (c) { c.setAttribute('tabindex', '0'); });
  document.addEventListener('languageChanged', function () {
    if (currentProjectId && projectModal && projectModal.classList.contains('open')) _openProject(currentProjectId);
  });
})();

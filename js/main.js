(function () {
  'use strict';

  // Mobile navigation drawer
  function initMobileNav() {
    const btn = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;

    const icon = btn.querySelector('.material-symbols-outlined');

    function setOpen(open) {
      nav.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', String(open));
      if (icon) icon.textContent = open ? 'close' : 'menu';
    }

    btn.addEventListener('click', function () {
      const isOpen = !nav.classList.contains('hidden');
      setOpen(!isOpen);
    });

    // Close drawer when clicking any link inside
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !nav.classList.contains('hidden')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  // Sync shared site contact & social details from CMS store
  function syncSiteDetails() {
    if (!window.PinuStore) return;
    const state = window.PinuStore.loadState();
    const site = state.site || {};

    document.querySelectorAll('[data-site-address]').forEach(function (el) {
      if (site.address) el.textContent = site.address;
    });
    document.querySelectorAll('[data-site-phone]').forEach(function (el) {
      if (site.phone) {
        el.textContent = site.phone;
        el.setAttribute('href', 'tel:' + site.phone.replace(/\s+/g, ''));
      }
    });
    document.querySelectorAll('[data-site-email]').forEach(function (el) {
      if (site.email) {
        el.textContent = site.email;
        el.setAttribute('href', 'mailto:' + site.email);
      }
    });
    document.querySelectorAll('[data-site-social="facebook"]').forEach(function (el) {
      if (site.facebook) el.setAttribute('href', site.facebook);
    });
    document.querySelectorAll('[data-site-social="instagram"]').forEach(function (el) {
      if (site.instagram) el.setAttribute('href', site.instagram);
    });
    document.querySelectorAll('[data-site-social="twitter"]').forEach(function (el) {
      if (site.twitter) el.setAttribute('href', site.twitter);
    });
    document.querySelectorAll('[data-site-social="onex"]').forEach(function (el) {
      if (site.onex) el.setAttribute('href', site.onex);
    });
  }

  function initScrollAnimations() {
    const main = document.querySelector('main');
    if (!main || !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const selector = 'main > section, main article, #gallery-grid > figure';
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -24px 0px' });

    function observeTargets(root) {
      if (root.matches && root.matches(selector)) {
        root.classList.add('scroll-reveal');
        if (root.matches('main article, #gallery-grid > figure')) {
          root.classList.add('scroll-reveal--card');
        }
        observer.observe(root);
      }

      if (!root.querySelectorAll) return;
      root.querySelectorAll(selector).forEach(function (target) {
        target.classList.add('scroll-reveal');
        if (target.matches('main article, #gallery-grid > figure')) {
          target.classList.add('scroll-reveal--card');
        }
        observer.observe(target);
      });
    }

    observeTargets(main);
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) observeTargets(node);
        });
      });
    }).observe(main, { childList: true, subtree: true });
  }

  // Reusable Lightbox with keyboard + mobile touch swipe
  function createLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return null;

    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbCat = document.getElementById('lightbox-category');
    const lbCounter = document.getElementById('lightbox-counter');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const prevMob = document.getElementById('lightbox-prev-mobile');
    const nextMob = document.getElementById('lightbox-next-mobile');

    let items = [];
    let currentIdx = 0;
    let lastFocused = null;

    function update() {
      const item = items[currentIdx];
      if (!item) return;
      if (lbImg) {
        lbImg.src = item.src;
        lbImg.alt = item.title || '';
      }
      if (lbTitle) lbTitle.textContent = item.title || '';
      if (lbCat) lbCat.textContent = item.cat || '';
      if (lbCounter) {
        const num = String(currentIdx + 1).padStart(2, '0');
        const tot = String(items.length).padStart(2, '0');
        lbCounter.textContent = items.length > 1 ? num + ' / ' + tot : '01 / 01';
      }
      const showNav = items.length > 1;
      [prevBtn, nextBtn, prevMob, nextMob].forEach(function (b) {
        if (b) b.classList.toggle('invisible', !showNav);
      });
    }

    function open(list, idx) {
      if (!list || !list.length) return;
      lastFocused = document.activeElement;
      items = list;
      currentIdx = Math.max(0, Math.min(idx || 0, list.length - 1));
      update();
      lightbox.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lightbox.classList.add('hidden');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    function prev() {
      if (items.length <= 1) return;
      currentIdx = (currentIdx - 1 + items.length) % items.length;
      update();
    }

    function next() {
      if (items.length <= 1) return;
      currentIdx = (currentIdx + 1) % items.length;
      update();
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevMob) prevMob.addEventListener('click', prev);
    if (nextMob) nextMob.addEventListener('click', next);

    // Click backdrop to close
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.hasAttribute('data-lightbox-backdrop')) {
        close();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });

    // Touch swipe navigation for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener('touchstart', function (e) {
      if (!e.touches || !e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
      } else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) {
        close();
      }
    }, { passive: true });

    return { open: open, close: close, prev: prev, next: next };
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    syncSiteDetails();
    initScrollAnimations();
    window.PinuUI = {
      lightbox: createLightbox()
    };
    if (window.PinuStore && window.PinuStore.isRemoteEnabled && window.PinuStore.isRemoteEnabled()) {
      window.PinuStore.syncFromRemote();
    }
  });

  window.addEventListener('pinu:state-updated', function () {
    syncSiteDetails();
  });
})();

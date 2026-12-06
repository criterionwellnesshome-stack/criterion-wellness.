// Criterion Holistic Wellness Home — Shared Components & Motion Controller (Stage 1)

async function loadComponent(elementId, filePath) {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to load ${filePath}: ${response.statusText}`);
    }
    const html = await response.text();
    const el = document.getElementById(elementId);
    if (el) {
      el.innerHTML = html;
    }

    if (elementId === 'nav-placeholder') {
      updateCartCount();
      initHeaderScroll();
      initDesktopDropdown();
      initMobileDrawer();
      setActiveNavLink();
    }
  } catch (error) {
    console.error('Error loading component:', error);
  }
}

// Highlight active navigation link
function setActiveNavLink() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/index.html';
  const currentFile = currentPath === '/' ? '/index.html' : currentPath;
  document.querySelectorAll('.site-desktop-nav a, .mobile-drawer-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    const normalized = href.startsWith('/') ? href : `/${href}`;
    if (normalized === currentFile || (currentFile === '/index.html' && normalized === '/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Header shrink on scroll (> 24px) & mobile scroll logo switch (DESIGN.md Sections 3 & 5)
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Desktop "Fertility Care" dropdown
function initDesktopDropdown() {
  const btn = document.getElementById('fertility-dropdown-btn');
  const menu = document.getElementById('fertility-dropdown-menu');
  if (!btn || !menu) return;

  const closeMenu = () => {
    btn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

// Mobile slide-in drawer (250ms from right over 30% scrim)
function initMobileDrawer() {
  const openBtn = document.getElementById('mobile-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const scrim = document.getElementById('mobile-drawer-scrim');
  const fertilityBtn = document.getElementById('mobile-fertility-btn');
  const fertilityList = document.getElementById('mobile-fertility-list');
  const fertilityIcon = document.getElementById('mobile-fertility-icon');

  if (!openBtn || !drawer || !scrim) return;

  const openDrawer = () => {
    drawer.classList.add('is-open');
    scrim.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  if (fertilityBtn && fertilityList) {
    fertilityBtn.addEventListener('click', () => {
      const expanded = fertilityList.classList.toggle('is-open');
      fertilityBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      if (fertilityIcon) fertilityIcon.textContent = expanded ? '−' : '+';
    });
  }
}

// Cart Count Synchronizer
function updateCartCount() {
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    let totalCount = 0;
    try {
      const cart = JSON.parse(localStorage.getItem('criterion_cart')) || [];
      totalCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    } catch {
      totalCount = 0;
    }
    cartCountElement.textContent = String(totalCount);
    cartCountElement.setAttribute('data-count', String(totalCount));
  }
}

// Calm scroll-reveal & count-up motion utilities (DESIGN.md Section 5)
function initMotionUtilities() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealEls = document.querySelectorAll('[data-reveal]');
  const archEls = document.querySelectorAll('[data-reveal-arch]');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px' }
  );

  revealEls.forEach((el) => {
    el.classList.add('reveal');
    if (el.dataset.revealDelay) {
      el.style.transitionDelay = `${el.dataset.revealDelay}ms`;
    }
    io.observe(el);
  });

  archEls.forEach((el) => {
    el.classList.add('reveal-arch');
    io.observe(el);
  });

  // Numbers band count-up (900ms ease-out, once only, with thousands separators)
  const countEls = document.querySelectorAll('[data-count-up]');
  if (countEls.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.countUp, 10);
          const suffix = el.dataset.countSuffix || '';
          if (Number.isNaN(target)) return;

          const duration = 900;
          const start = performance.now();
          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = Math.round(target * eased).toLocaleString('en-US');
            el.textContent = `${val}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );

    countEls.forEach((el) => countObserver.observe(el));
  }
}

// Image slot auto-loader (DESIGN.md Section 7: dropping a real photo at data-src loads it cleanly)
function initImageSlots() {
  document.querySelectorAll('.image-slot[data-src]').forEach((slot) => {
    const src = slot.getAttribute('data-src');
    if (!src) return;
    const alt = slot.getAttribute('data-alt') || '';
    const img = new Image();
    img.onload = () => {
      img.className = 'image-slot-photo';
      img.alt = alt;
      slot.appendChild(img);
    };
    img.src = src;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadComponent('nav-placeholder', '/components/nav.html');
  loadComponent('footer-placeholder', '/components/footer.html');
  initMotionUtilities();
  initImageSlots();
});

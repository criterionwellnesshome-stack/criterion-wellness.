// Criterion Holistic Wellness Home — Homepage Interactions (Stage 2)

// Single data object for the homepage Numbers band (DESIGN.md Section 4, Layout B)
window.CRITERION_HOME_NUMBERS = [
  { value: 8, suffix: '+', label: 'Years in practice' },
  { value: 1300, suffix: '+', label: 'Patients supported' },
  { value: 30, suffix: '+', label: 'States across Nigeria' },
  { value: 25, suffix: '', label: 'Countries our formulas have reached' }
];

document.addEventListener('DOMContentLoaded', () => {
  initHeroScrollLink();
  renderHomepageNumbers();
  initFiveGreens();
  initFillingTimeline();
  renderHomepageProducts();
  renderHomepageStories();
});

// 1. Hero "See how it works" smooth scroll (respects prefers-reduced-motion)
function initHeroScrollLink() {
  const btn = document.getElementById('hero-how-it-works');
  const target = document.getElementById('home-process-section');
  if (!btn || !target) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
}

// 1b. Render Numbers band from single data object with count-up + thousands separators
function renderHomepageNumbers() {
  const grid = document.getElementById('home-numbers-grid');
  if (!grid || !Array.isArray(window.CRITERION_HOME_NUMBERS)) return;

  grid.innerHTML = window.CRITERION_HOME_NUMBERS.map((item) => {
    const formatted = `${Number(item.value).toLocaleString('en-US')}${item.suffix || ''}`;
    return `
      <div class="number-cell">
        <span class="chwh-number" data-home-count="${item.value}" data-home-suffix="${item.suffix || ''}">${formatted}</span>
        <span class="number-caption">${item.label}</span>
      </div>
    `;
  }).join('');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) return;

  const nums = Array.from(grid.querySelectorAll('[data-home-count]'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.homeCount, 10);
        const suffix = el.dataset.homeSuffix || '';
        const idx = nums.indexOf(el);
        if (Number.isNaN(target)) return;

        el.textContent = `0${suffix}`;
        const duration = 2600;
        const delay = Math.max(0, idx) * 140;
        const start = performance.now() + delay;

        const step = (now) => {
          if (now < start) {
            requestAnimationFrame(step);
            return;
          }
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 2.2);
          el.textContent = `${Math.round(target * eased).toLocaleString('en-US')}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.25 }
  );

  nums.forEach((el) => observer.observe(el));
}

// 2. Signature Moment #2: Five Greens ("How we can help")
function initFiveGreens() {
  const container = document.getElementById('five-greens');
  if (!container) return;

  const panels = Array.from(container.querySelectorAll('.fg-panel'));
  if (panels.length === 0) return;

  const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;
  let collapsedPanel = null;

  function setOpenPanel(targetPanel) {
    panels.forEach((panel) => {
      const open = targetPanel !== null && panel === targetPanel;
      panel.classList.toggle('is-open', open);
      const btn = panel.querySelector('.fg-panel-top');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  panels.forEach((panel) => {
    const btn = panel.querySelector('.fg-panel-top');
    if (!btn) return;

    // Header button toggles open/closed (only "Learn more ->" inside the open body navigates)
    btn.addEventListener('click', () => {
      const currentlyOpen = panel.classList.contains('is-open');
      if (currentlyOpen) {
        setOpenPanel(null);
        collapsedPanel = panel;
      } else {
        collapsedPanel = null;
        setOpenPanel(panel);
      }
    });

    // Desktop hover & focus widen closed panels (until explicitly collapsed until mouseleave)
    panel.addEventListener('mouseenter', () => {
      if (isDesktop() && collapsedPanel !== panel) {
        setOpenPanel(panel);
      }
    });

    panel.addEventListener('mouseleave', () => {
      if (collapsedPanel === panel) {
        collapsedPanel = null;
      }
    });

    btn.addEventListener('focus', () => {
      if (isDesktop() && collapsedPanel !== panel) {
        setOpenPanel(panel);
      }
    });
  });
}

// 3. Signature Moment #3: Roofline + Filling Timeline ("Understand first. Then guide.")
function initFillingTimeline() {
  const section = document.getElementById('home-process-section');
  const fill = document.getElementById('timeline-fill');
  if (!section || !fill) return;

  const steps = Array.from(section.querySelectorAll('.timeline-step'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

  if (reducedMotion) {
    steps.forEach((s) => s.classList.add('is-reached'));
    return;
  }

  let ticking = false;

  const updateProgress = () => {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;

    // Progress 0 -> 1 as section travels from entering lower viewport to upper viewport
    const start = vh * 0.85;
    const end = vh * 0.15 - rect.height * 0.35;
    const raw = (start - rect.top) / (start - end);
    const progress = Math.max(0, Math.min(1, raw));
    const pct = `${Math.round(progress * 100)}%`;

    if (isDesktop()) {
      fill.style.width = pct;
      fill.style.height = '1.5px';
    } else {
      fill.style.height = pct;
      fill.style.width = '1.5px';
    }

    const thresholds = [0.05, 0.33, 0.62, 0.88];
    steps.forEach((step, idx) => {
      if (progress >= thresholds[idx]) {
        step.classList.add('is-reached');
      } else {
        step.classList.remove('is-reached');
      }
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateProgress);
    }
  };

  updateProgress();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

// 4. Render Featured Products from existing single source of truth (js/catalog-data.js)
function renderHomepageProducts() {
  const rail = document.getElementById('homepage-featured-grid');
  if (!rail || typeof CRITERION_PRODUCTS === 'undefined') return;

  const featuredIds = ['gonado-guard', 'genesis-plus', 'womens-cycle-support'];
  const items = featuredIds
    .map((id) => CRITERION_PRODUCTS[id])
    .filter(Boolean);

  rail.innerHTML = items
    .map((p) => {
      const imgSrc = (p.images && p.images[0]) ? p.images[0] : '';
      const isDirect = p.purchaseType === 'DIRECT_PURCHASE';
      const audienceLabel = p.category.toLowerCase().includes('female')
        ? 'FOR WOMEN'
        : p.category.toLowerCase().includes('male')
        ? 'FOR MEN'
        : p.category.toUpperCase();

      return `
        <a href="/product-detail.html?id=${encodeURIComponent(p.id)}" class="chwh-product-card">
          <div class="chwh-product-media">
            <img src="${imgSrc}" alt="${p.name}" loading="lazy" width="320" height="320">
          </div>
          <div class="chwh-product-body">
            <span class="chwh-product-cat">${audienceLabel}</span>
            <strong class="chwh-product-name">${p.name}</strong>
            <div class="chwh-product-foot">
              <span class="chwh-product-price">${p.formattedPrice}</span>
              <span class="chwh-product-tag ${isDirect ? 'chwh-product-tag--direct' : 'chwh-product-tag--consult'}">
                ${isDirect ? 'Order directly' : 'After consultation'}
              </span>
            </div>
          </div>
        </a>
      `;
    })
    .join('');
}

// 5. Render Homepage "In their words" strip from shared testimonials data (DESIGN.md Section 8)
// Shows only entries with consentConfirmed === true; hidden if fewer than 2 consented stories exist.
function renderHomepageStories() {
  const section = document.getElementById('home-stories');
  const grid = document.getElementById('home-stories-grid');
  if (!section || !grid) return;

  const list = Array.isArray(window.CRITERION_TESTIMONIALS)
    ? window.CRITERION_TESTIMONIALS.filter((item) => item && item.consentConfirmed === true && item.quote)
    : [];

  if (list.length < 2) {
    section.hidden = true;
    return;
  }

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const featured = list.slice(0, 2);
  grid.innerHTML = featured
    .map((item) => {
      const meta = [item.initials, item.city, item.areaOfCare].filter(Boolean).map(escapeHtml).join(' &middot; ');
      return `
        <figure class="home-story-card">
          <span class="home-story-mark" aria-hidden="true">&ldquo;</span>
          <blockquote class="home-story-quote">${escapeHtml(item.quote)}</blockquote>
          <figcaption class="home-story-meta">${meta}</figcaption>
        </figure>
      `;
    })
    .join('');

  section.hidden = false;
}

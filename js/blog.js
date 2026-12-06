// js/blog.js — Stage 6 & Section 8 Public Blog Controller

const ARTICLE_OVERRIDES = {
  'irregular-periods-and-what-your-menstrual-cycle-may-be-telling-you': {
    coverTitle: 'Irregular periods',
    excerpt:
      "What a changing cycle can say about ovulation, hormones and lifestyle, and when it's worth getting checked.",
  },
  semenanalysis: {
    coverTitle: 'Reading a semen analysis',
    excerpt:
      'What each line of a semen analysis report means, and why one result is rarely the whole story.',
  },
};

const TRAILING_CONNECTORS = new Set([
  'and',
  'or',
  'of',
  'the',
  'to',
  'a',
  'an',
  'for',
  'in',
  'on',
  'with',
  'what',
  'may',
  'your',
]);

const KNOWN_ACRONYMS = new Set(['PCOS', 'IVF', 'IUI', 'STI', 'STIS', 'PID', 'UTI', 'DNA', 'CHWH']);

function toSentenceCase(label) {
  const words = String(label || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  return words
    .map((word, idx) => {
      const upper = word.toUpperCase();
      if (KNOWN_ACRONYMS.has(upper)) return upper;
      if (idx === 0) return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      return word.toLowerCase();
    })
    .join(' ');
}

function getCoverTitle(art) {
  if (art?.coverTitle) return art.coverTitle;
  const override = ARTICLE_OVERRIDES[art?.slug];
  if (override?.coverTitle) return override.coverTitle;

  const words = String(art?.title || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4);

  while (words.length > 2 && TRAILING_CONNECTORS.has(words[words.length - 1].toLowerCase())) {
    words.pop();
  }
  return words.join(' ');
}

function getExcerpt(art) {
  if (art?.excerpt) return art.excerpt;
  const override = ARTICLE_OVERRIDES[art?.slug];
  if (override?.excerpt) return override.excerpt;
  return art?.summary || art?.seo_description || '';
}

document.addEventListener('DOMContentLoaded', () => {
  const featuredEl = document.getElementById('blogFeaturedArticle');
  const gridEl = document.getElementById('blogGrid');
  const paginationEl = document.getElementById('blogPagination');
  const categoriesPillsEl = document.getElementById('blogCategoriesPills');
  const searchInput = document.getElementById('blogSearchInput');

  const urlParams = new URLSearchParams(window.location.search);
  let currentCategory = urlParams.get('category') || '';
  let currentSearch = urlParams.get('q') || '';
  let currentPage = parseInt(urlParams.get('page') || '1', 10);

  if (searchInput && currentSearch) {
    searchInput.value = currentSearch;
  }

  loadCategories();
  loadArticles();

  let searchTimeout = null;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        currentSearch = e.target.value.trim();
        currentPage = 1;
        updateUrlParams();
        loadArticles();
      }, 300);
    });
  }

  async function loadCategories() {
    if (!categoriesPillsEl) return;
    try {
      const res = await fetch('/api/blog/categories');
      if (!res.ok) return;
      const data = await res.json();
      const categories = (data.categories || []).filter(
        (cat) => Number(cat.published_article_count) > 0
      );

      let html = `<button type="button" class="chip ${!currentCategory ? 'is-active' : ''}" data-category="">All</button>`;
      categories.forEach((cat) => {
        const isActive = currentCategory === cat.slug;
        const topicName = toSentenceCase(cat.name);
        html += `<button type="button" class="chip ${isActive ? 'is-active' : ''}" data-category="${escapeAttr(cat.slug)}">${escapeHtml(topicName)}</button>`;
      });

      categoriesPillsEl.innerHTML = html;
      categoriesPillsEl.querySelectorAll('.chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          categoriesPillsEl.querySelectorAll('.chip').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          currentCategory = btn.getAttribute('data-category') || '';
          currentPage = 1;
          updateUrlParams();
          loadArticles();
        });
      });
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }

  function formatDate(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  function renderFeatured(art) {
    if (!featuredEl || !art) return;
    const dateStr = formatDate(art.published_at);
    const articleUrl = `/blog/${encodeURIComponent(art.slug)}`;
    const catName = toSentenceCase(art.category_name || 'Wellness');
    const coverTitle = getCoverTitle(art);
    const excerpt = getExcerpt(art);

    featuredEl.innerHTML = `
      <a href="${articleUrl}" class="blog-featured-v2">
        <div class="branded-cover blog-featured-cover">
          <img src="/design/assets/logo-white.png" alt="" class="branded-cover-watermark" aria-hidden="true">
          <span class="branded-cover-pill">${escapeHtml(catName)}</span>
          <span class="branded-cover-title">${escapeHtml(coverTitle)}</span>
        </div>
        <div class="blog-featured-body">
          <span class="chwh-label">LATEST &middot; ${art.reading_time_minutes || 4} MIN READ</span>
          <strong class="blog-featured-title">${escapeHtml(art.title)}</strong>
          ${excerpt ? `<p class="blog-featured-excerpt">${escapeHtml(excerpt)}</p>` : ''}
          <div class="blog-featured-meta">
            <time>${dateStr}</time>
            <span class="blog-featured-cta">Read article &rarr;</span>
          </div>
        </div>
      </a>
    `;
  }

  function renderMoreItem(art, idx, showPill) {
    const dateStr = formatDate(art.published_at);
    const articleUrl = `/blog/${encodeURIComponent(art.slug)}`;
    const catName = toSentenceCase(art.category_name || 'Wellness');
    const coverTitle = getCoverTitle(art);
    const excerpt = getExcerpt(art);
    const softClass = idx % 2 === 1 ? ' blog-row-cover--soft' : '';

    return `
      <a href="${articleUrl}" class="blog-row">
        <div class="blog-row-cover${softClass}">
          <img src="/design/assets/logo-white.png" alt="" class="branded-cover-watermark" aria-hidden="true">
          ${showPill ? `<span class="branded-cover-pill">${escapeHtml(catName)}</span>` : ''}
          <span class="blog-row-cover-title">${escapeHtml(coverTitle)}</span>
        </div>
        <div class="blog-row-body">
          <span class="chwh-label">${escapeHtml(catName)} &middot; ${art.reading_time_minutes || 4} min read</span>
          <strong class="blog-row-title">${escapeHtml(art.title)}</strong>
          ${excerpt ? `<span class="blog-row-excerpt">${escapeHtml(excerpt)}</span>` : ''}
          <time class="blog-row-date">${dateStr}</time>
        </div>
      </a>
    `;
  }

  async function loadArticles() {
    if (!gridEl) return;
    if (featuredEl) featuredEl.innerHTML = '';
    gridEl.className = 'blog-more';
    gridEl.innerHTML = `<p style="color: var(--text-muted); padding: 24px 0;">Loading articles...</p>`;

    try {
      const params = new URLSearchParams();
      params.set('page', currentPage);
      params.set('limit', 10);
      if (currentCategory) params.set('category', currentCategory);
      if (currentSearch) params.set('q', currentSearch);

      const res = await fetch(`/api/blog/articles?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch articles');

      const data = await res.json();
      const articles = data.articles || [];
      const pagination = data.pagination || { total: 0, totalPages: 1 };

      if (articles.length === 0) {
        if (featuredEl) featuredEl.innerHTML = '';
        gridEl.innerHTML = `
          <div style="padding: 36px 20px; border: 1px solid var(--line); border-radius: 12px; text-align: center;">
            <h3 style="margin: 0 0 8px;">No articles found</h3>
            <p style="color: var(--text-muted); margin: 0 0 18px;">${currentSearch ? `No published articles matched "${escapeHtml(currentSearch)}".` : 'There are currently no articles in this topic.'}</p>
            <button type="button" class="chwh-btn chwh-btn-secondary" id="clearFiltersBtn">View all articles</button>
          </div>
        `;
        document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
          currentCategory = '';
          currentSearch = '';
          currentPage = 1;
          if (searchInput) searchInput.value = '';
          categoriesPillsEl?.querySelectorAll('.chip').forEach((b) => b.classList.remove('is-active'));
          categoriesPillsEl?.querySelector('[data-category=""]')?.classList.add('is-active');
          updateUrlParams();
          loadArticles();
        });
        renderPagination(pagination);
        return;
      }

      let remaining = articles;
      if (currentPage === 1 && featuredEl) {
        renderFeatured(articles[0]);
        remaining = articles.slice(1);
      }

      if (remaining.length > 0) {
        const totalCount = Number(pagination.total ?? articles.length);
        const useGrid = totalCount >= 3 && remaining.length >= 2;
        const gridColsClass = remaining.length >= 3 ? 'blog-more--cols-3' : '';
        gridEl.className = useGrid ? `blog-more blog-more--grid ${gridColsClass}`.trim() : 'blog-more blog-more--list';
        gridEl.innerHTML = `
          <h2 class="blog-more-head">More articles</h2>
          <div class="blog-more-items">
            ${remaining.map((art, i) => renderMoreItem(art, i, useGrid)).join('')}
          </div>
        `;
      } else {
        gridEl.innerHTML = '';
      }

      renderPagination(pagination);
    } catch {
      gridEl.innerHTML = `<p style="color: #A33A2E; padding: 24px 0;">Unable to load articles right now. Please refresh.</p>`;
    }
  }

  function renderPagination(pagination) {
    if (!paginationEl) return;
    const { page, totalPages } = pagination;
    if (totalPages <= 1) {
      paginationEl.innerHTML = '';
      return;
    }

    let html = `<button type="button" class="chip" id="prevPageBtn" ${page <= 1 ? 'disabled' : ''}>&larr; Previous</button>`;
    for (let i = 1; i <= totalPages; i++) {
      html += `<button type="button" class="chip ${i === page ? 'is-active' : ''}" data-page="${i}">${i}</button>`;
    }
    html += `<button type="button" class="chip" id="nextPageBtn" ${page >= totalPages ? 'disabled' : ''}>Next &rarr;</button>`;

    paginationEl.innerHTML = html;

    document.getElementById('prevPageBtn')?.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        updateUrlParams();
        loadArticles();
      }
    });
    document.getElementById('nextPageBtn')?.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        updateUrlParams();
        loadArticles();
      }
    });
    paginationEl.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = parseInt(btn.getAttribute('data-page'), 10);
        if (p !== currentPage) {
          currentPage = p;
          updateUrlParams();
          loadArticles();
        }
      });
    });
  }

  function updateUrlParams() {
    const params = new URLSearchParams();
    if (currentCategory) params.set('category', currentCategory);
    if (currentSearch) params.set('q', currentSearch);
    if (currentPage > 1) params.set('page', currentPage);
    const newQuery = params.toString() ? `?${params.toString()}` : window.location.pathname;
    window.history.replaceState({}, '', newQuery);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
});

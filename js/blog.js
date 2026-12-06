// js/blog.js — Stage 6 Public Blog Controller (matches blog-mobile.html & DESIGN.md, uses existing CMS APIs)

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
      const categories = data.categories || [];

      let html = `<button type="button" class="chip ${!currentCategory ? 'is-active' : ''}" data-category="">All</button>`;
      categories.forEach((cat) => {
        const isActive = currentCategory === cat.slug;
        html += `<button type="button" class="chip ${isActive ? 'is-active' : ''}" data-category="${escapeAttr(cat.slug)}">${escapeHtml(cat.name)} (${cat.published_article_count})</button>`;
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
    const catLabel = (art.category_name || 'Wellness').toUpperCase();

    featuredEl.innerHTML = `
      <a href="${articleUrl}" class="blog-featured-v2">
        <div class="branded-cover" style="border-radius: 0; min-height: 220px;">
          <img src="/design/assets/logo-white.png" alt="" class="branded-cover-watermark" aria-hidden="true">
          <span class="branded-cover-pill">${escapeHtml(catLabel)}</span>
          <span class="branded-cover-title">${escapeHtml(art.title)}</span>
        </div>
        <div style="padding: 22px; display: flex; flex-direction: column; gap: 8px; justify-content: center;">
          <span class="chwh-label">LATEST &middot; ${art.reading_time_minutes || 4} MIN READ</span>
          <strong style="font-weight: 600; font-size: var(--type-title); line-height: 1.35; color: var(--green-deep);">${escapeHtml(art.title)}</strong>
          ${art.summary ? `<p style="margin: 0; font-size: var(--type-secondary); line-height: 1.6; color: var(--text-muted);">${escapeHtml(art.summary)}</p>` : ''}
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px; font-size: var(--type-secondary); color: var(--text-muted);">
            <time>${dateStr}</time>
            <span style="font-weight: 600; color: var(--green-deep);">Read article &rarr;</span>
          </div>
        </div>
      </a>
    `;
  }

  function renderRow(art, idx) {
    const dateStr = formatDate(art.published_at);
    const articleUrl = `/blog/${encodeURIComponent(art.slug)}`;
    const catLabel = (art.category_name || 'Wellness').toUpperCase();
    const bgStyle = idx % 2 === 0 ? 'background-color: var(--green-soft);' : 'background-color: var(--green-deep);';

    return `
      <a href="${articleUrl}" class="blog-list-item-v2">
        <div class="blog-list-thumb-v2" style="${bgStyle}">
          <span>${escapeHtml(art.category_name || 'Article')}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 5px; flex: 1;">
          <span class="chwh-label" style="font-size: var(--type-label);">${escapeHtml(catLabel)} &middot; ${art.reading_time_minutes || 4} MIN</span>
          <strong style="font-weight: 600; font-size: var(--type-title); line-height: 1.35; color: var(--green-deep);">${escapeHtml(art.title)}</strong>
          ${art.summary ? `<span style="font-size: var(--type-secondary); line-height: 1.5; color: var(--text-muted);">${escapeHtml(art.summary)}</span>` : ''}
          <time style="font-size: var(--type-chip); color: rgba(0,0,0,0.55);">${dateStr}</time>
        </div>
      </a>
    `;
  }

  async function loadArticles() {
    if (!gridEl) return;
    if (featuredEl) featuredEl.innerHTML = '';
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

      gridEl.innerHTML = remaining.length > 0
        ? `<h2 style="font-size: 1.25rem; margin: 0 0 8px;">More articles</h2>${remaining.map(renderRow).join('')}`
        : '';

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

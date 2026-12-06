// js/products.js — Stage 4 Shop Catalog Controller (uses single source of truth js/catalog-data.js)

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('shop-products-grid');
  const chipsContainer = document.getElementById('shop-category-chips');
  if (!grid || typeof CRITERION_PRODUCTS === 'undefined') return;

  const PRODUCT_ORDER = [
    'gonado-guard',
    'genesis-plus',
    'womens-cycle-support',
    'micro-guard',
    'hepato-guard',
    'ulcer-care',
  ];

  const FILTER_MAP = {
    'gonado-guard': { group: 'men', label: 'FOR MEN' },
    'genesis-plus': { group: 'men', label: 'FOR MEN' },
    'womens-cycle-support': { group: 'women', label: 'FOR WOMEN' },
    'micro-guard': { group: 'infections', label: 'INFECTIONS' },
    'hepato-guard': { group: 'general', label: 'GENERAL' },
    'ulcer-care': { group: 'general', label: 'GENERAL' },
  };

  function addToCart(productId, buttonEl) {
    const product = CRITERION_PRODUCTS[productId];
    if (!product || product.purchaseType !== 'DIRECT_PURCHASE') return;

    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('criterion_cart')) || [];
    } catch {
      cart = [];
    }

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        packSize: product.packSize,
        img: (product.images && product.images[0]) ? `/${product.images[0].replace(/^\//, '')}` : '',
        quantity: 1,
      });
    }

    localStorage.setItem('criterion_cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') {
      updateCartCount();
    }

    if (buttonEl) {
      const original = buttonEl.textContent;
      buttonEl.textContent = 'Added to cart';
      setTimeout(() => {
        buttonEl.textContent = original;
      }, 1400);
    }
  }

  function renderProducts(filter = 'all') {
    const items = PRODUCT_ORDER
      .map((id) => CRITERION_PRODUCTS[id])
      .filter(Boolean)
      .filter((p) => {
        if (filter === 'all') return true;
        return (FILTER_MAP[p.id]?.group || 'general') === filter;
      });

    grid.innerHTML = items
      .map((p) => {
        const meta = FILTER_MAP[p.id] || { label: 'GENERAL' };
        const imgSrc = (p.images && p.images[0]) ? `/${p.images[0].replace(/^\//, '')}` : '';
        const isDirect = p.purchaseType === 'DIRECT_PURCHASE';

        return `
          <article class="shop-card">
            <a href="/product-detail.html?id=${encodeURIComponent(p.id)}" class="shop-card-media">
              <img src="${imgSrc}" alt="${p.name}" loading="lazy" width="320" height="320">
            </a>
            <div class="shop-card-body">
              <span class="shop-card-cat">${meta.label}</span>
              <a href="/product-detail.html?id=${encodeURIComponent(p.id)}" class="shop-card-title">${p.name}</a>
              <span class="shop-card-price">${p.formattedPrice}</span>
              <span class="shop-card-tag ${isDirect ? 'shop-card-tag--direct' : 'shop-card-tag--consult'}">
                ${isDirect ? 'Order directly' : 'After consultation'}
              </span>
            </div>
            ${isDirect
              ? `<button type="button" class="shop-card-action shop-card-action--direct" data-add-cart="${p.id}">Add to cart</button>`
              : `<a href="/consultation.html?product=${encodeURIComponent(p.id)}" class="shop-card-action shop-card-action--consult">Book a free consultation</a>`
            }
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.getAttribute('data-add-cart'), btn);
      });
    });
  }

  if (chipsContainer) {
    chipsContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      chipsContainer.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderProducts(chip.getAttribute('data-filter') || 'all');
    });
  }

  renderProducts('all');
});

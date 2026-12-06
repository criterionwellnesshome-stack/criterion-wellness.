// js/condition-products.js
// Renders related real Criterion Life products on condition pages from js/catalog-data.js

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('condition-related-products');
  if (!grid || typeof CRITERION_PRODUCTS === 'undefined') return;

  const idsAttr = grid.getAttribute('data-product-ids') || '';
  const ids = idsAttr.split(',').map((s) => s.trim()).filter(Boolean);
  const items = ids.map((id) => CRITERION_PRODUCTS[id]).filter(Boolean);

  grid.innerHTML = items
    .map((p) => {
      const imgSrc = (p.images && p.images[0]) ? `/${p.images[0].replace(/^\//, '')}` : '';
      const isDirect = p.purchaseType === 'DIRECT_PURCHASE';
      const catLabel = p.category.toLowerCase().includes('female')
        ? 'FOR WOMEN'
        : p.category.toLowerCase().includes('male')
        ? 'FOR MEN'
        : p.category.toLowerCase().includes('microbial')
        ? 'INFECTIONS'
        : 'GENERAL';

      return `
        <article class="shop-card">
          <a href="/product-detail.html?id=${encodeURIComponent(p.id)}" class="shop-card-media">
            <img src="${imgSrc}" alt="${p.name}" loading="lazy" width="320" height="320">
          </a>
          <div class="shop-card-body">
            <span class="shop-card-cat">${catLabel}</span>
            <a href="/product-detail.html?id=${encodeURIComponent(p.id)}" class="shop-card-title">${p.name}</a>
            <span class="shop-card-price">${p.formattedPrice}</span>
            <span class="shop-card-tag ${isDirect ? 'shop-card-tag--direct' : 'shop-card-tag--consult'}">
              ${isDirect ? 'Order directly' : 'After consultation'}
            </span>
          </div>
          ${isDirect
            ? `<a href="/product-detail.html?id=${encodeURIComponent(p.id)}" class="shop-card-action shop-card-action--direct">View product</a>`
            : `<a href="/consultation.html" class="shop-card-action shop-card-action--consult">Book a free consultation</a>`
          }
        </article>
      `;
    })
    .join('');
});

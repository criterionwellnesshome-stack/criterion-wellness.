// js/product-detail.js — Stage 4 Product Detail Controller (matches product-detail-mobile.html)

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('pdp-root');
  if (!root || typeof CRITERION_PRODUCTS === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'gonado-guard';
  const product = CRITERION_PRODUCTS[id] || CRITERION_PRODUCTS['gonado-guard'];

  document.title = `${product.name} | The Criterion Holistic Wellness Home`;

  const imgSrc = (product.images && product.images[0]) ? `/${product.images[0].replace(/^\//, '')}` : '';
  const isDirect = product.purchaseType === 'DIRECT_PURCHASE';
  const waMsg = encodeURIComponent(`Hello Criterion Holistic Wellness Home, I would like to ask about ${product.name}.`);

  const testNoteMap = {
    'gonado-guard': { text: 'Best used as part of a plan that starts with a semen analysis.', anchor: '#semen-analysis' },
    'genesis-plus': { text: 'Best used as part of a plan that starts with a semen analysis.', anchor: '#semen-analysis' },
    'womens-cycle-support': { text: 'Often paired with hormone profile checks and pelvic ultrasound where needed.', anchor: '#hormonal-tests' },
    'micro-guard': { text: 'Best used after laboratory infection screening identifies what is present.', anchor: '#infection-screening' },
    'hepato-guard': { text: 'Speak with our team if you have liver concerns or take regular medication.', anchor: '' },
    'ulcer-care': { text: 'Speak with a doctor promptly if you have severe or persistent abdominal pain.', anchor: '' },
  };

  const testNote = testNoteMap[product.id] || { text: 'Natural wellness support works best alongside proper assessment.', anchor: '' };
  const info = product.productInformation || {};
  const quality = product.qualityInformation || {};
  const safety = product.importantInformation || {};
  const shortName = product.name.replace(/^Criterion Life\s+/i, '');

  const relatedItems = (product.relatedProducts || [])
    .map((rid) => CRITERION_PRODUCTS[rid])
    .filter(Boolean)
    .slice(0, 3);

  root.innerHTML = `
    <section class="inner-hero">
      <div class="chwh-container">
        <nav class="chwh-breadcrumb" aria-label="Breadcrumb">
          <a href="/index.html">Home</a>
          <span aria-hidden="true">&rsaquo;</span>
          <a href="/products.html">Products</a>
          <span aria-hidden="true">&rsaquo;</span>
          <span>${shortName}</span>
        </nav>

        <div class="pdp-grid">
          <div class="pdp-media-box">
            <img src="${imgSrc}" alt="${product.name}" width="420" height="420">
          </div>

          <div class="pdp-summary">
            <span class="shop-card-cat" style="font-size: 0.75rem;">${product.category.toUpperCase()}</span>
            <h1 style="margin: 0;">${product.name}</h1>
            <p style="margin: 0; color: var(--text-muted);">${product.shortDescription}</p>

            <div class="pdp-price-row">
              <span class="pdp-price">${product.formattedPrice}</span>
              <span class="pdp-tag-pill ${isDirect ? 'shop-card-tag--direct' : 'shop-card-tag--consult'}">
                ${isDirect ? 'Order directly' : 'After consultation'}
              </span>
            </div>

            <div class="cta-stack" style="margin-top: 6px;">
              ${isDirect
                ? `<button type="button" id="pdp-add-cart-btn" class="chwh-btn chwh-btn-primary">Add to cart</button>`
                : `<a href="/consultation.html?product=${encodeURIComponent(product.id)}" class="chwh-btn chwh-btn-primary">Book a free consultation</a>`
              }
              <p class="cta-wa-quiet">
                Prefer to talk first? <a href="https://wa.me/2349012367492?text=${waMsg}" target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
              </p>
            </div>

            <div class="callout-brown" style="margin-top: 8px;">
              <strong class="callout-brown-label">Test first</strong>
              <p>${testNote.text} ${testNote.anchor ? `<a href="/tests-and-investigations.html${testNote.anchor}" style="font-weight: 600;">How the test works &rarr;</a>` : ''}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="band-tint">
      <div class="chwh-container" style="max-width: 780px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
        <div>
          <h2 style="font-size: 1.35rem; margin: 0 0 8px;">About this formula</h2>
          <p style="margin: 0; color: var(--text);">${product.fullDescription}</p>
        </div>

        <div>
          <h2 style="font-size: 1.35rem; margin: 0 0 8px;">Designed to support</h2>
          <ul style="padding-left: 20px; line-height: 1.75; color: var(--text);">
            ${(product.supportAreas || []).map((area) => `<li>${area}</li>`).join('')}
          </ul>
        </div>

        <div>
          <h2 style="font-size: 1.35rem; margin: 0 0 8px;">How to use</h2>
          <p style="margin: 0; color: var(--text);">${product.usage?.recommended || ''} ${product.usage?.instructions || ''}</p>
        </div>
      </div>
    </section>

    <section class="band-white">
      <div class="chwh-container" style="display: flex; flex-direction: column; gap: 36px;">
        <div>
          <h2 style="font-size: 1.35rem; margin: 0 0 12px;">Product information</h2>
          <div class="pdp-spec-table">
            <div class="pdp-spec-row"><span>Form</span><span>${info.form || product.form}</span></div>
            <div class="pdp-spec-row"><span>Pack size</span><span>${info.packSize || product.packSize}</span></div>
            <div class="pdp-spec-row"><span>Serving</span><span>${info.servingSize || 'As directed'}</span></div>
            <div class="pdp-spec-row"><span>Servings</span><span>${info.servingsPerPack || 'Standard supply'}</span></div>
            <div class="pdp-spec-row"><span>Storage</span><span>${info.storage || 'Cool, dry place'}</span></div>
          </div>
        </div>

        <div style="max-width: 680px; display: flex; flex-direction: column; gap: 10px;">
          <h2 style="font-size: 1.35rem; margin: 0;">Quality &amp; safety</h2>
          <p style="margin: 0; color: var(--text);">Regulatory status: ${quality.regulatoryStatus || 'NAFDAC application in progress.'}</p>
          <p style="margin: 0; color: var(--text);">${safety.warnings || 'Speak to us before use if you take regular medication or manage a health condition. Keep out of reach of children.'}</p>
          <p class="responsible-note">Herbal dietary supplement. Not intended to diagnose, treat or cure any disease.</p>
        </div>

        ${relatedItems.length > 0 ? `
          <div>
            <h2 style="font-size: 1.35rem; margin: 0 0 18px;">Related formulas</h2>
            <div class="shop-grid">
              ${relatedItems.map((rp) => {
                const rImg = (rp.images && rp.images[0]) ? `/${rp.images[0].replace(/^\//, '')}` : '';
                const rDirect = rp.purchaseType === 'DIRECT_PURCHASE';
                return `
                  <article class="shop-card">
                    <a href="/product-detail.html?id=${encodeURIComponent(rp.id)}" class="shop-card-media">
                      <img src="${rImg}" alt="${rp.name}" loading="lazy" width="280" height="280">
                    </a>
                    <div class="shop-card-body">
                      <a href="/product-detail.html?id=${encodeURIComponent(rp.id)}" class="shop-card-title">${rp.name}</a>
                      <span class="shop-card-price">${rp.formattedPrice}</span>
                      <span class="shop-card-tag ${rDirect ? 'shop-card-tag--direct' : 'shop-card-tag--consult'}">${rDirect ? 'Order directly' : 'After consultation'}</span>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </section>
  `;

  const addBtn = document.getElementById('pdp-add-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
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
          img: imgSrc,
          quantity: 1,
        });
      }
      localStorage.setItem('criterion_cart', JSON.stringify(cart));
      if (typeof updateCartCount === 'function') updateCartCount();
      addBtn.textContent = 'Added to cart';
      setTimeout(() => {
        addBtn.textContent = 'Add to cart';
      }, 1500);
    });
  }
});

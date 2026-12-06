// The Criterion Holistic Wellness Home — Cart Controller (Stage 4)

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('criterion_cart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem('criterion_cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') {
      updateCartCount();
    }
  } catch (e) {
    console.error('Error saving cart to localStorage', e);
  }
}

function formatNaira(amount) {
  return '₦' + Number(amount || 0).toLocaleString('en-NG');
}

function renderCartPage() {
  const root = document.getElementById('cart-root');
  if (!root) return;

  let cart = getCart();

  // Enforce rule: Consultation-required products must not be in direct cart
  let consultationItemsFound = false;
  if (typeof CRITERION_PRODUCTS !== 'undefined') {
    const filteredCart = cart.filter((item) => {
      const product = CRITERION_PRODUCTS[item.id];
      if (product && product.purchaseType === 'CONSULTATION_REQUIRED') {
        consultationItemsFound = true;
        return false;
      }
      return true;
    });

    if (consultationItemsFound) {
      cart = filteredCart;
      saveCart(cart);
    }
  }

  if (!cart || cart.length === 0) {
    root.innerHTML = `
      <div style="max-width: 560px; padding: 32px 24px; background: var(--tint); border: 1px solid var(--line); border-radius: 12px; display: flex; flex-direction: column; gap: 14px;">
        <h2 style="margin: 0;">Your cart is empty</h2>
        <p style="margin: 0; color: var(--text-muted);">Explore Criterion Life herbal formulas available to order directly, or book a free consultation if you'd like guidance first.</p>
        ${consultationItemsFound ? `
          <div class="callout-brown">
            <strong class="callout-brown-label">Consultation required</strong>
            <p>Consultation-only formulas are arranged after a free assessment rather than through the direct cart.</p>
          </div>
        ` : ''}
        <div class="cta-pair" style="margin-top: 6px;">
          <a href="/products.html" class="chwh-btn chwh-btn-primary">View products</a>
          <a href="/consultation.html" class="chwh-btn chwh-btn-secondary">Book a free consultation</a>
        </div>
      </div>
    `;
    return;
  }

  let subtotal = 0;
  const rowsHtml = cart
    .map((item, idx) => {
      const catalogItem = typeof CRITERION_PRODUCTS !== 'undefined' ? CRITERION_PRODUCTS[item.id] : null;
      const unitPrice = catalogItem ? catalogItem.price : (item.price || 0);
      const qty = Math.max(1, item.quantity || 1);
      const lineTotal = unitPrice * qty;
      subtotal += lineTotal;

      const rawImg = (catalogItem && catalogItem.images && catalogItem.images[0])
        ? catalogItem.images[0]
        : (item.img || '/design/assets/logo-icon.png');
      const imgSrc = rawImg.startsWith('/') || rawImg.startsWith('http') ? rawImg : `/${rawImg}`;
      const packSize = catalogItem ? catalogItem.packSize : (item.packSize || '');

      return `
        <div class="cart-row-v2">
          <img src="${imgSrc}" alt="${item.name}" class="cart-thumb-v2">
          <div style="flex: 1; display: flex; flex-direction: column; gap: 4px;">
            <a href="/product-detail.html?id=${encodeURIComponent(item.id)}" style="font-weight: 600; color: var(--green-deep); font-size: var(--type-secondary);">${item.name}</a>
            ${packSize ? `<span style="font-size: var(--type-secondary); color: var(--text-muted);">${packSize}</span>` : ''}
            <span style="font-size: var(--type-secondary); font-weight: 600; color: var(--black);">${formatNaira(unitPrice)} each</span>
          </div>
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px;">
            <div style="display: inline-flex; align-items: center; border: 1px solid var(--line); border-radius: 8px; overflow: hidden;">
              <button type="button" data-dec="${idx}" aria-label="Decrease quantity" style="width: 36px; height: 36px; border: 0; background: var(--white); color: var(--green-deep); font-size: var(--type-title); cursor: pointer;">&minus;</button>
              <span style="min-width: 28px; text-align: center; font-size: var(--type-secondary); font-weight: 600;">${qty}</span>
              <button type="button" data-inc="${idx}" aria-label="Increase quantity" style="width: 36px; height: 36px; border: 0; background: var(--white); color: var(--green-deep); font-size: var(--type-title); cursor: pointer;">+</button>
            </div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <strong style="font-size: var(--type-secondary); color: var(--black);">${formatNaira(lineTotal)}</strong>
              <button type="button" data-remove="${idx}" style="border: 0; background: transparent; color: var(--brown); font-size: var(--type-chip); font-weight: 600; cursor: pointer;">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const waOrderLines = cart
    .map((item) => `- ${item.name} x${item.quantity || 1}`)
    .join('\n');
  const waOrderUrl = `https://wa.me/2349012367492?text=${encodeURIComponent(
    `Hello Criterion Holistic Wellness Home, I would like to order:\n${waOrderLines}\nTotal: ${formatNaira(subtotal)}`
  )}`;

  root.innerHTML = `
    <div class="cart-layout-v2">
      <div>${rowsHtml}</div>

      <aside class="cart-summary-v2">
        <h2 style="font-size: 1.3rem; margin: 0;">Order summary</h2>
        <div style="display: flex; justify-content: space-between; font-size: var(--type-secondary); padding-top: 8px; border-top: 1px solid var(--line);">
          <span style="color: var(--text-muted);">Subtotal</span>
          <strong style="color: var(--black); font-size: 1.125rem;">${formatNaira(subtotal)}</strong>
        </div>
        <p style="margin: 0; font-size: var(--type-secondary); color: var(--text-muted); line-height: 1.55;">Delivery details and payment confirmation are arranged directly with our team.</p>
        <a href="/checkout.html" class="chwh-btn chwh-btn-primary">Proceed to checkout</a>
        <a href="${waOrderUrl}" target="_blank" rel="noopener noreferrer" class="chwh-btn chwh-btn-secondary">Order via WhatsApp</a>
      </aside>
    </div>
  `;

  root.querySelectorAll('[data-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-inc'), 10);
      cart[idx].quantity = (cart[idx].quantity || 1) + 1;
      saveCart(cart);
      renderCartPage();
    });
  });

  root.querySelectorAll('[data-dec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-dec'), 10);
      if ((cart[idx].quantity || 1) > 1) {
        cart[idx].quantity -= 1;
        saveCart(cart);
        renderCartPage();
      }
    });
  });

  root.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-remove'), 10);
      cart.splice(idx, 1);
      saveCart(cart);
      renderCartPage();
    });
  });
}

document.addEventListener('DOMContentLoaded', renderCartPage);

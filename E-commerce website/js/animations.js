/* ============================================================
   PRINTORA — Premium Animation Engine v3
   Scroll · Counter · Quick View (Float) · Cart Drawer
   ============================================================ */

(function () {
  'use strict';

  /* ══════════════════════════════════════════
     1. SCROLL PROGRESS BAR
  ══════════════════════════════════════════ */
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.prepend(progressBar);
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + '%';
  }, { passive: true });

  /* ══════════════════════════════════════════
     2. NAVBAR SHRINK ON SCROLL
  ══════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ══════════════════════════════════════════
     3. SCROLL REVEALS
  ══════════════════════════════════════════ */
  const revealObserver = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); }
    }),
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ══════════════════════════════════════════
     4. STAGGERED CARD ENTRY
  ══════════════════════════════════════════ */
  const cardObserver = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.grid-card').forEach((card, i) => {
          setTimeout(() => card.classList.add('card-visible'), i * 100);
        });
        cardObserver.unobserve(e.target);
      }
    }),
    { threshold: 0.05 }
  );
  const grid = document.getElementById('productsGrid');
  if (grid) cardObserver.observe(grid);

  /* ══════════════════════════════════════════
     5. COUNTER ANIMATION
  ══════════════════════════════════════════ */
  function animateCounter(el, target, suffix, duration = 1600) {
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const statsObserver = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.header-stat strong[data-count]').forEach(el => {
          animateCounter(el, parseInt(el.dataset.count), el.dataset.suffix || '');
        });
        statsObserver.unobserve(e.target);
      }
    }),
    { threshold: 0.5 }
  );
  const statsRow = document.querySelector('.page-header-stats');
  if (statsRow) statsObserver.observe(statsRow);

  /* ══════════════════════════════════════════
     6. FLOATING ORBS IN HEADER
  ══════════════════════════════════════════ */
  const header = document.querySelector('.page-header');
  if (header) {
    for (let i = 0; i < 6; i++) {
      const orb = document.createElement('div');
      orb.classList.add('header-orb');
      const size = Math.random() * 80 + 30;
      orb.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s;animation-duration:${Math.random()*6+6}s;opacity:${Math.random()*0.12+0.03};`;
      header.appendChild(orb);
    }
  }

  /* ══════════════════════════════════════════
     7. MAGNETIC 3D CARD TILT
  ══════════════════════════════════════════ */
  document.querySelectorAll('.grid-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top  - r.height / 2;
      card.style.transform = `translateY(-10px) rotateX(${(y/r.height)*6}deg) rotateY(${-(x/r.width)*6}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ══════════════════════════════════════════
     8. FILTER RIPPLE + ANIMATION
  ══════════════════════════════════════════ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.grid-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      // Ripple
      const ripple = document.createElement('span');
      ripple.classList.add('ripple-effect');
      const rect = this.getBoundingClientRect();
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top  = (e.clientY - rect.top) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);

      // Filter
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const val = this.getAttribute('data-filter');
      cards.forEach((card, i) => {
        const match = val === 'all' || card.getAttribute('data-cat') === val;
        if (match) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, i * 55);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => { card.style.display = 'none'; }, 260);
        }
      });
    });
  });

  /* ══════════════════════════════════════════
     CART SYSTEM
  ══════════════════════════════════════════ */
  const CART_KEY = 'printora_cart_v1';

  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  }
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  }

  // Exposed globally for inline onclick handlers
  window.updateQty = function (id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        saveCart(cart.filter(i => i.id !== id));
        return;
      }
    }
    saveCart(cart);
  };

  window.removeFromCart = function (id) {
    saveCart(getCart().filter(i => i.id !== id));
  };

  function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    bumpCartIcon();
  }

  function bumpCartIcon() {
    const countEl = document.getElementById('cartCount');
    if (!countEl) return;
    countEl.classList.remove('bump');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => countEl.classList.add('bump'));
    });
    setTimeout(() => countEl.classList.remove('bump'), 350);
  }

  function renderCart() {
    const cart = getCart();
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const count = cart.reduce((s, i) => s + i.qty, 0);

    // Badge — hide when empty, show when items exist
    const countEl = document.getElementById('cartCount');
    if (countEl) {
      countEl.textContent = count;
      countEl.style.display = count > 0 ? 'flex' : 'none';
    }

    // Total
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = '₹' + total;

    // Footer show/hide
    const footer = document.getElementById('cartFooter');
    if (footer) footer.style.display = cart.length ? 'block' : 'none';

    // Items
    const itemsEl = document.getElementById('cartItems');
    if (!itemsEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="cart-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <p>Your cart is empty</p>
        </div>`;
      return;
    }

    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">
          ${item.img
            ? `<img src="${item.img}" alt="${item.name}">`
            : `<div class="cart-ph">${item.placeholder || item.name.substring(0,6)}</div>`
          }
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty('${item.id}', -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">✕</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  /* ══════════════════════════════════════════
     CART DRAWER — OPEN / CLOSE
  ══════════════════════════════════════════ */
  const cartDrawer  = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartIconBtn = document.getElementById('cartIconBtn');
  const cartClose   = document.getElementById('cartClose');

  function openCart() {
    cartDrawer?.classList.add('open');
    cartOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    cartDrawer?.classList.remove('open');
    cartOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  cartIconBtn?.addEventListener('click', openCart);
  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);

  // Cart checkout — build WhatsApp message from all items
  document.getElementById('cartCheckoutBtn')?.addEventListener('click', () => {
    const cart = getCart();
    if (!cart.length) return;
    const lines = cart.map(i => `• ${i.name} x${i.qty} = ₹${i.price * i.qty}`).join('\n');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const msg = `Hi, I want to place an order:\n\n${lines}\n\nTotal: ₹${total}\n\nPlease confirm availability.`;
    const waNum = document.querySelector('meta[name="wa-number"]')?.content || '918454954438';
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  });

  /* ══════════════════════════════════════════
     9. QUICK VIEW MODAL (Float Animation)
  ══════════════════════════════════════════ */
  const qvOverlay     = document.getElementById('qvOverlay');
  const qvClose       = document.getElementById('qvClose');
  const qvImgWrap     = document.getElementById('qvImgWrap');
  const qvImg         = document.getElementById('qvImg');
  const qvPlaceholder = document.getElementById('qvPlaceholder');
  const qvName        = document.getElementById('qvName');
  const qvPrice       = document.getElementById('qvPrice');
  const qvBuyBtn      = document.getElementById('qvBuyBtn');
  const qvAddToCart   = document.getElementById('qvAddToCart');

  // Current product in QV
  let currentQvProduct = null;

  function openQuickView(card) {
    currentQvProduct = {
      id:          card.dataset.id,
      name:        card.dataset.name,
      price:       parseInt(card.dataset.price),
      img:         card.dataset.img   || null,
      placeholder: card.dataset.placeholder || '',
    };

    qvName.textContent  = currentQvProduct.name;
    qvPrice.textContent = '₹' + currentQvProduct.price;
    qvBuyBtn.href       = '/api/buy/' + currentQvProduct.id;

    if (currentQvProduct.img) {
      qvImg.src = currentQvProduct.img;
      qvImg.alt = currentQvProduct.name;
      qvImgWrap.style.display = 'block';
      qvPlaceholder.classList.remove('show');
    } else {
      qvImgWrap.style.display = 'none';
      qvPlaceholder.textContent = currentQvProduct.placeholder || currentQvProduct.name.toUpperCase();
      qvPlaceholder.classList.add('show');
    }

    qvOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    qvOverlay?.classList.remove('active');
    document.body.style.overflow = '';
    currentQvProduct = null;
  }

  // QV Add to Cart button
  qvAddToCart?.addEventListener('click', () => {
    if (!currentQvProduct) return;
    addToCart(currentQvProduct);
    // Flash button feedback
    qvAddToCart.textContent = '✓ ADDED!';
    qvAddToCart.style.background = 'rgba(74,222,128,0.15)';
    qvAddToCart.style.borderColor = 'rgba(74,222,128,0.4)';
    setTimeout(() => {
      qvAddToCart.textContent = 'ADD TO CART';
      qvAddToCart.style.background = '';
      qvAddToCart.style.borderColor = '';
    }, 1400);
  });

  // Trigger on .quick-view click
  document.querySelectorAll('.quick-view').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openQuickView(btn.closest('.grid-card'));
    });
  });

  // Also open on image area click
  document.querySelectorAll('.grid-card-img').forEach(imgBox => {
    imgBox.addEventListener('click', e => {
      if (e.target.closest('.wish-btn') || e.target.closest('.quick-view') || e.target.closest('.grid-badge')) return;
      openQuickView(imgBox.closest('.grid-card'));
    });
  });

  qvClose?.addEventListener('click', closeQuickView);
  qvOverlay?.addEventListener('click', e => { if (e.target === qvOverlay) closeQuickView(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeQuickView(); closeCart(); } });

  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  renderCart(); // restore cart from localStorage on page load

})();

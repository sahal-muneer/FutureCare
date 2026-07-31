// ============================================================
//  FutureCare – Main Application JavaScript
// ============================================================

// ── Product Data ────────────────────────────────────────────
const PRODUCTS = [
  // Mobility Aids
  { id:1,  name:'Deluxe Foldable Wheelchair',      cat:'mobility',    price:1299, rating:4.8, reviews:142, icon:'fa-wheelchair',        badge:'Best Seller', desc:'Lightweight aluminum frame, foldable for easy transport. Weight capacity 120kg.' },
  { id:2,  name:'Standard Manual Wheelchair',      cat:'mobility',    price:799,  rating:4.5, reviews:98,  icon:'fa-wheelchair-move',   badge:'',            desc:'Durable steel frame manual wheelchair with padded seat and armrests.' },
  { id:3,  name:'Adjustable Forearm Crutches',     cat:'mobility',    price:249,  rating:4.6, reviews:76,  icon:'fa-person-walking',    badge:'',            desc:'Ergonomic forearm crutches, height adjustable, non-slip rubber tips.' },
  { id:4,  name:'4-Wheel Rollator Walker',         cat:'mobility',    price:599,  rating:4.7, reviews:54,  icon:'fa-person-walking-with-cane', badge:'New', desc:'Sturdy rollator with seat, hand brakes and storage basket.' },
  { id:5,  name:'Walking Stick – Adjustable',      cat:'mobility',    price:129,  rating:4.4, reviews:201, icon:'fa-staff-snake',       badge:'',            desc:'Aluminum adjustable walking cane with ergonomic handle and rubber tip.' },
  // Respiratory
  { id:6,  name:'Oxygen Face Mask – Adult',        cat:'respiratory', price:89,   rating:4.7, reviews:310, icon:'fa-head-side-mask',    badge:'Best Seller', desc:'High-quality medical-grade silicone oxygen mask for adult use.' },
  { id:7,  name:'Pediatric Oxygen Mask',           cat:'respiratory', price:79,   rating:4.6, reviews:187, icon:'fa-head-side-mask',    badge:'',            desc:'Soft silicone pediatric oxygen mask, age 2–8 years.' },
  { id:8,  name:'Portable Nebulizer Machine',      cat:'respiratory', price:349,  rating:4.8, reviews:223, icon:'fa-lungs',             badge:'Top Rated',   desc:'Compact compressor nebulizer for asthma & respiratory therapy at home.' },
  { id:9,  name:'Surgical Face Mask (50 pcs)',     cat:'respiratory', price:49,   rating:4.5, reviews:512, icon:'fa-head-side-mask',    badge:'',            desc:'3-ply disposable surgical masks, fluid-resistant, BFE ≥99%.' },
  { id:10, name:'N95 Respirator Mask (10 pcs)',    cat:'respiratory', price:119,  rating:4.9, reviews:389, icon:'fa-head-side-mask',    badge:'Premium',     desc:'NIOSH-approved N95 masks with adjustable nose clip.' },
  // Monitoring
  { id:11, name:'Digital Blood Pressure Monitor',  cat:'monitoring',  price:299,  rating:4.8, reviews:445, icon:'fa-heart-pulse',       badge:'Best Seller', desc:'Automatic upper arm BP monitor with large LCD display and memory for 60 readings.' },
  { id:12, name:'Fingertip Pulse Oximeter',        cat:'monitoring',  price:129,  rating:4.7, reviews:632, icon:'fa-hand-fist',         badge:'Top Rated',   desc:'Instant SpO2 and pulse rate reading with OLED display.' },
  { id:13, name:'Digital Thermometer',             cat:'monitoring',  price:69,   rating:4.6, reviews:289, icon:'fa-temperature-half',  badge:'',            desc:'Fast 10-second reading oral/rectal/axillary thermometer, fever alert.' },
  { id:14, name:'Glucose Monitoring Kit',          cat:'monitoring',  price:399,  rating:4.7, reviews:178, icon:'fa-droplet',           badge:'',            desc:'Complete blood glucose meter kit with lancets, test strips and carry case.' },
  // Orthopedic
  { id:15, name:'Lumbar Support Back Brace',       cat:'ortho',       price:199,  rating:4.6, reviews:267, icon:'fa-person',            badge:'',            desc:'Breathable mesh lumbar brace for lower back pain relief and posture support.' },
  { id:16, name:'Knee Support Brace – Medium',     cat:'ortho',       price:149,  rating:4.5, reviews:312, icon:'fa-bone',              badge:'Best Seller', desc:'Compression knee brace for sports, arthritis and post-surgery recovery.' },
  { id:17, name:'Wrist Splint – Universal',        cat:'ortho',       price:99,   rating:4.4, reviews:143, icon:'fa-hand',              badge:'',            desc:'Adjustable wrist splint for carpal tunnel, sprains and tendinitis.' },
  { id:18, name:'Cervical Neck Collar – Soft',     cat:'ortho',       price:119,  rating:4.5, reviews:198, icon:'fa-head-side',         badge:'',            desc:'Foam cervical collar for neck pain relief and whiplash support.' },
  // Home Care
  { id:19, name:'Hospital Bed – Electric',         cat:'homecare',    price:4999, rating:4.9, reviews:67,  icon:'fa-bed-pulse',         badge:'Premium',     desc:'Electric adjustable hospital bed with side rails, head and foot elevation.' },
  { id:20, name:'Commode Wheelchair',              cat:'homecare',    price:699,  rating:4.6, reviews:89,  icon:'fa-toilet',            badge:'',            desc:'3-in-1 commode chair – toilet, shower chair and wheelchair combo.' },
  { id:21, name:'Bed Rails – Pair',                cat:'homecare',    price:349,  rating:4.5, reviews:54,  icon:'fa-bed',               badge:'',            desc:'Adjustable steel bed rails for patient safety and positioning.' },
  { id:22, name:'Anti-Bedsore Air Mattress',       cat:'homecare',    price:799,  rating:4.8, reviews:112, icon:'fa-mattress-pillow',   badge:'Top Rated',   desc:'Alternating pressure air mattress system for pressure sore prevention.' },
  // First Aid
  { id:23, name:'First Aid Kit – Deluxe 100pc',   cat:'firstaid',    price:189,  rating:4.7, reviews:534, icon:'fa-kit-medical',       badge:'Best Seller', desc:'100-piece comprehensive first aid kit for home, office and travel.' },
  { id:24, name:'Sterile Gauze Bandages (20 pcs)', cat:'firstaid',    price:39,   rating:4.6, reviews:287, icon:'fa-bandage',           badge:'',            desc:'Medical-grade sterile gauze bandages, individually wrapped.' },
  { id:25, name:'Disposable Latex Gloves (50 pcs)',cat:'firstaid',    price:59,   rating:4.5, reviews:412, icon:'fa-hand-dots',         badge:'',            desc:'Powder-free latex examination gloves, 50-piece box.' },
  { id:26, name:'Digital Forehead Thermometer',    cat:'monitoring',  price:199,  rating:4.8, reviews:367, icon:'fa-thermometer',       badge:'New',         desc:'Non-contact infrared forehead thermometer with 1-second reading.' },
];

// ── Utilities ────────────────────────────────────────────────
function getCart() { return JSON.parse(localStorage.getItem('fcCart') || '[]'); }
function saveCart(cart) { localStorage.setItem('fcCart', JSON.stringify(cart)); }
function getOrders() { return JSON.parse(localStorage.getItem('fcOrders') || '[]'); }
function saveOrders(o) { localStorage.setItem('fcOrders', JSON.stringify(o)); }
function getUser() { return JSON.parse(localStorage.getItem('fcUser') || 'null'); }

function formatQAR(n) { return 'QAR ' + Number(n).toLocaleString('en-QA', {minimumFractionDigits:2, maximumFractionDigits:2}); }

function stars(r) {
  let s = '';
  for(let i=1;i<=5;i++){
    if(i<=Math.floor(r)) s+='<i class="fa-solid fa-star"></i>';
    else if(i-0.5<=r) s+='<i class="fa-solid fa-star-half-stroke"></i>';
    else s+='<i class="fa-regular fa-star"></i>';
  }
  return s;
}

// ── Cart Badge ───────────────────────────────────────────────
function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((a,b)=>a+b.qty,0);
  document.querySelectorAll('#cartBadge').forEach(el => {
    el.textContent = count;
    el.style.display = count>0 ? 'inline-flex' : 'none';
  });
}

// ── Auth Nav ─────────────────────────────────────────────────
function updateAuthNav() {
  const user = getUser();
  const el = document.getElementById('authNavItem');
  if(!el) return;
  if(user) {
    el.innerHTML = `<div class="user-menu">
      <button class="user-btn" onclick="toggleUserMenu()">
        <i class="fa-solid fa-circle-user"></i> ${user.name} ${user.type==='guest'?'<span class="guest-tag">Guest</span>':''}
      </button>
      <div class="user-dropdown" id="userDropdown">
        <a href="orders.html"><i class="fa-solid fa-list-check"></i> My Orders</a>
        <a href="#" onclick="logout()"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
      </div>
    </div>`;
  } else {
    el.innerHTML = `<a href="login.html" class="btn-nav-login">Login</a>`;
  }
}

function toggleUserMenu() {
  document.getElementById('userDropdown')?.classList.toggle('show');
}

function logout() {
  localStorage.removeItem('fcUser');
  window.location.href = 'index.html';
}

// ── Toast ────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  if(!t) return;
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}

// ── Product Card ─────────────────────────────────────────────
function productCard(p) {
  const cart = getCart();
  const inCart = cart.find(c=>c.id===p.id);
  return `
    <div class="product-card" data-id="${p.id}" data-cat="${p.cat}" data-price="${p.price}" data-name="${p.name.toLowerCase()}">
      ${p.badge ? `<div class="prod-badge">${p.badge}</div>` : ''}
      <div class="prod-icon-wrap">
        <i class="fa-solid ${p.icon} prod-icon"></i>
      </div>
      <div class="prod-info">
        <span class="prod-cat">${catLabel(p.cat)}</span>
        <h4>${p.name}</h4>
        <p class="prod-desc">${p.desc}</p>
        <div class="prod-rating">${stars(p.rating)} <span>(${p.reviews})</span></div>
        <div class="prod-footer">
          <div class="prod-price">${formatQAR(p.price)}</div>
          <button class="btn-add-cart ${inCart?'added':''}" onclick="addToCart(${p.id})">
            ${inCart ? '<i class="fa-solid fa-check"></i> Added' : '<i class="fa-solid fa-cart-plus"></i> Add to Cart'}
          </button>
        </div>
      </div>
    </div>`;
}

function catLabel(c) {
  const m = {mobility:'Mobility Aids',respiratory:'Respiratory',monitoring:'Monitoring',ortho:'Orthopedic',homecare:'Home Care',firstaid:'First Aid'};
  return m[c]||c;
}

// ── Homepage Featured ────────────────────────────────────────
function renderFeaturedProducts() {
  const grid = document.getElementById('featuredGrid');
  if(!grid) return;
  const featured = PRODUCTS.filter(p=>p.badge).slice(0,6);
  grid.innerHTML = featured.map(productCard).join('');
}

// ── Products Page ────────────────────────────────────────────
function renderAllProducts(list) {
  const grid = document.getElementById('productsGrid');
  if(!grid) return;
  const data = list || PRODUCTS;
  document.getElementById('productCount').textContent = `Showing ${data.length} product${data.length!==1?'s':''}`;
  grid.innerHTML = data.length ? data.map(productCard).join('') : `<div class="empty-state"><i class="fa-solid fa-search"></i><h3>No products found</h3><p>Try adjusting your filters</p></div>`;
}

function applyFilters() {
  const cat = document.getElementById('catFilter')?.value || 'all';
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 9999);
  const sort = document.getElementById('sortFilter')?.value || 'default';
  const search = document.getElementById('searchInput')?.value.toLowerCase() || '';

  let data = PRODUCTS.filter(p => {
    return (cat==='all' || p.cat===cat) &&
           p.price<=maxPrice &&
           (p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search));
  });

  if(sort==='price-asc') data.sort((a,b)=>a.price-b.price);
  else if(sort==='price-desc') data.sort((a,b)=>b.price-a.price);
  else if(sort==='name') data.sort((a,b)=>a.name.localeCompare(b.name));

  renderAllProducts(data);
}

// ── Add to Cart ───────────────────────────────────────────────
function addToCart(id) {
  const product = PRODUCTS.find(p=>p.id===id);
  if(!product) return;
  let cart = getCart();
  const idx = cart.findIndex(c=>c.id===id);
  if(idx>-1) cart[idx].qty++;
  else cart.push({...product, qty:1});
  saveCart(cart);
  updateCartBadge();
  showToast(`${product.name} added to cart!`);
  // Refresh card state
  document.querySelectorAll(`[data-id="${id}"] .btn-add-cart`).forEach(btn=>{
    btn.innerHTML='<i class="fa-solid fa-check"></i> Added';
    btn.classList.add('added');
  });
}

// ── Render Cart ───────────────────────────────────────────────
function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  if(!itemsEl) return;
  const cart = getCart();

  if(cart.length===0) {
    itemsEl.innerHTML = `<div class="empty-state full"><i class="fa-solid fa-cart-shopping"></i><h3>Your cart is empty</h3><p>Start adding medical equipment to your cart</p><a href="products.html" class="btn-primary">Browse Products</a></div>`;
    if(summaryEl) summaryEl.innerHTML='';
    return;
  }

  itemsEl.innerHTML = `
    <div class="cart-header-row">
      <h3>Cart Items (${cart.reduce((a,b)=>a+b.qty,0)})</h3>
      <button class="btn-clear" onclick="clearCart()"><i class="fa-solid fa-trash"></i> Clear Cart</button>
    </div>
    ${cart.map(item=>`
    <div class="cart-item" id="citem-${item.id}">
      <div class="cart-item-icon"><i class="fa-solid ${item.icon}"></i></div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-cat">${catLabel(item.cat)}</span>
        <div class="cart-item-price">${formatQAR(item.price)} <span>each</span></div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)"><i class="fa-solid fa-minus"></i></button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},1)"><i class="fa-solid fa-plus"></i></button>
      </div>
      <div class="cart-item-subtotal">${formatQAR(item.price*item.qty)}</div>
      <button class="cart-remove" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-xmark"></i></button>
    </div>`).join('')}`;

  const subtotal = cart.reduce((a,b)=>a+b.price*b.qty,0);
  const shipping = subtotal>=500 ? 0 : 30;
  const total = subtotal + shipping;

  if(summaryEl) summaryEl.innerHTML = `
    <h3><i class="fa-solid fa-receipt"></i> Order Summary</h3>
    <div class="summary-row"><span>Subtotal</span><span>${formatQAR(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping===0?'<span class="free-ship">FREE</span>':formatQAR(shipping)}</span></div>
    ${shipping>0?`<p class="free-note"><i class="fa-solid fa-info-circle"></i> Add ${formatQAR(500-subtotal)} more for free shipping!</p>`:''}
    <div class="summary-row total-row"><span>Total</span><span>${formatQAR(total)}</span></div>
    <div class="summary-row vat-note"><small>Inclusive of VAT</small></div>
    <button onclick="proceedToCheckout()" class="btn-primary full-width"><i class="fa-solid fa-shield-halved"></i> Proceed to Checkout</button>
    <a href="products.html" class="btn-secondary full-width mt-8"><i class="fa-solid fa-arrow-left"></i> Continue Shopping</a>
    <div class="secure-badges">
      <span><i class="fa-solid fa-lock"></i> Secure</span>
      <span><i class="fa-solid fa-shield-halved"></i> SSL</span>
      <span><i class="fa-solid fa-rotate-left"></i> Easy Returns</span>
    </div>`;
}

function changeQty(id, delta) {
  let cart = getCart();
  const idx = cart.findIndex(c=>c.id===id);
  if(idx===-1) return;
  cart[idx].qty += delta;
  if(cart[idx].qty<=0) cart.splice(idx,1);
  saveCart(cart);
  updateCartBadge();
  renderCart();
}

function removeFromCart(id) {
  let cart = getCart().filter(c=>c.id!==id);
  saveCart(cart);
  updateCartBadge();
  renderCart();
}

function clearCart() {
  if(confirm('Clear all items from cart?')) { saveCart([]); updateCartBadge(); renderCart(); }
}

// ── Checkout Guard ────────────────────────────────────────────
function proceedToCheckout() {
  const user = getUser();
  if(!user || user.type === 'guest') {
    // Save intent so login can redirect back
    localStorage.setItem('fcRedirectAfterLogin', 'payment.html');
    // Show a friendly modal instead of just redirecting
    showLoginPromptModal();
  } else {
    window.location.href = 'payment.html';
  }
}

function showLoginPromptModal() {
  // Remove any existing modal
  const old = document.getElementById('loginPromptModal');
  if(old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'loginPromptModal';
  modal.innerHTML = `
    <div class="modal-overlay" onclick="closeLoginPrompt()"></div>
    <div class="modal-box">
      <div class="modal-icon"><i class="fa-solid fa-lock"></i></div>
      <h3>Sign In to Continue</h3>
      <p>Create a free account or log in to place your order and track it in <strong>My Orders</strong>.</p>
      <div class="modal-perks">
        <div class="modal-perk"><i class="fa-solid fa-list-check"></i> Track all your orders</div>
        <div class="modal-perk"><i class="fa-solid fa-clock-rotate-left"></i> View order history</div>
        <div class="modal-perk"><i class="fa-solid fa-shield-halved"></i> Secure checkout</div>
      </div>
      <div class="modal-actions">
        <a href="login.html" class="btn-primary"><i class="fa-solid fa-right-to-bracket"></i> Login / Sign Up</a>
        <button class="btn-secondary" onclick="closeLoginPrompt()">Continue Shopping</button>
      </div>
      <button class="modal-close" onclick="closeLoginPrompt()"><i class="fa-solid fa-xmark"></i></button>
    </div>`;
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  setTimeout(() => modal.querySelector('.modal-box').classList.add('modal-in'), 10);
}

function closeLoginPrompt() {
  const modal = document.getElementById('loginPromptModal');
  if(modal) { modal.remove(); document.body.style.overflow = ''; }
}

// ── Payment Summary ───────────────────────────────────────────
function renderPaymentSummary() {
  const itemsEl = document.getElementById('paymentSummaryItems');
  const totalsEl = document.getElementById('paymentTotals');
  const cart = getCart();
  if(!itemsEl) return;

  if(cart.length===0) {
    itemsEl.innerHTML = '<p>No items in cart. <a href="products.html">Go shop</a></p>'; return;
  }

  const subtotal = cart.reduce((a,b)=>a+b.price*b.qty,0);
  const shipping = subtotal>=500?0:30;
  const total = subtotal+shipping;

  itemsEl.innerHTML = cart.map(i=>`
    <div class="pay-item">
      <div class="pay-item-icon"><i class="fa-solid ${i.icon}"></i></div>
      <div class="pay-item-info"><strong>${i.name}</strong><span>Qty: ${i.qty}</span></div>
      <div class="pay-item-price">${formatQAR(i.price*i.qty)}</div>
    </div>`).join('');

  if(totalsEl) totalsEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${formatQAR(subtotal)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>${shipping===0?'FREE':formatQAR(shipping)}</span></div>
    <div class="summary-row total-row"><span><strong>Total</strong></span><span><strong>${formatQAR(total)}</strong></span></div>`;

  // Pre-fill name if user logged in
  const user = getUser();
  if(user && user.name!=='Guest') {
    const nameEl = document.getElementById('dlvName');
    if(nameEl) nameEl.value = user.name;
  }
}

// ── Save Order ────────────────────────────────────────────────
function saveOrder(delivery) {
  const cart = getCart();
  const subtotal = cart.reduce((a,b)=>a+b.price*b.qty,0);
  const shipping = subtotal>=500?0:30;
  const total = subtotal+shipping;
  const orderId = 'FC-' + Date.now().toString().slice(-8);
  const order = {
    id: orderId,
    date: new Date().toLocaleDateString('en-QA',{day:'2-digit',month:'short',year:'numeric'}),
    time: new Date().toLocaleTimeString('en-QA',{hour:'2-digit',minute:'2-digit'}),
    items: [...cart],
    subtotal, shipping, total,
    delivery,
    status: 'Confirmed',
    statusColor: 'green'
  };
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  saveCart([]);
  updateCartBadge();
  localStorage.setItem('fcLastOrder', JSON.stringify(order));
}

// ── Show Last Order (Success Page) ────────────────────────────
function showLastOrder() {
  const order = JSON.parse(localStorage.getItem('fcLastOrder') || 'null');
  const el = document.getElementById('orderDetailsCard');
  if(!el || !order) return;
  el.innerHTML = `
    <div class="order-meta">
      <div class="meta-item"><i class="fa-solid fa-hashtag"></i><div><small>Order ID</small><strong>${order.id}</strong></div></div>
      <div class="meta-item"><i class="fa-solid fa-calendar"></i><div><small>Date</small><strong>${order.date}, ${order.time}</strong></div></div>
      <div class="meta-item"><i class="fa-solid fa-wallet"></i><div><small>Payment</small><strong>${payLabel(order.delivery?.payMethod)}</strong></div></div>
      <div class="meta-item"><i class="fa-solid fa-indian-rupee-sign"></i><div><small>Total</small><strong>${formatQAR(order.total)}</strong></div></div>
    </div>
    <div class="order-items-list">
      ${order.items.map(i=>`<div class="oi-row"><i class="fa-solid ${i.icon}"></i><span>${i.name} × ${i.qty}</span><span>${formatQAR(i.price*i.qty)}</span></div>`).join('')}
    </div>`;
}

function payLabel(m) {
  return {upi:'UPI Payment',card:'Credit/Debit Card',cod:'Cash on Delivery'}[m]||'Online Payment';
}

// ── Render Orders Page ────────────────────────────────────────
function renderOrders() {
  const el = document.getElementById('ordersContainer');
  if(!el) return;
  const orders = getOrders();
  const user = getUser();

  if(!user) {
    el.innerHTML = `<div class="empty-state full"><i class="fa-solid fa-lock"></i><h3>Please Login</h3><p>Sign in to view your order history</p><a href="login.html" class="btn-primary">Login</a></div>`;
    return;
  }

  if(orders.length===0) {
    el.innerHTML = `<div class="empty-state full"><i class="fa-solid fa-box-open"></i><h3>No Orders Yet</h3><p>You haven't placed any orders yet. Start shopping!</p><a href="products.html" class="btn-primary">Browse Products</a></div>`;
    return;
  }

  el.innerHTML = orders.map(o=>`
    <div class="order-card">
      <div class="order-card-header">
        <div class="order-id-date">
          <strong><i class="fa-solid fa-receipt"></i> ${o.id}</strong>
          <span>${o.date} at ${o.time}</span>
        </div>
        <div class="order-status ${o.statusColor||'green'}">
          <i class="fa-solid fa-circle-check"></i> ${o.status}
        </div>
      </div>
      <div class="order-card-items">
        ${o.items.map(i=>`
          <div class="order-item-row">
            <div class="oi-icon"><i class="fa-solid ${i.icon}"></i></div>
            <div class="oi-details">
              <span class="oi-name">${i.name}</span>
              <span class="oi-qty">Qty: ${i.qty}</span>
            </div>
            <div class="oi-price">${formatQAR(i.price*i.qty)}</div>
          </div>`).join('')}
      </div>
      <div class="order-card-footer">
        <div class="order-delivery">
          <i class="fa-solid fa-location-dot"></i> ${o.delivery?.address || 'Doha, Qatar'} · ${payLabel(o.delivery?.payMethod)}
        </div>
        <div class="order-total-line">
          <span>Total:</span> <strong>${formatQAR(o.total)}</strong>
        </div>
      </div>
    </div>`).join('');
}

// ── Hamburger ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', ()=>{
  const hb = document.getElementById('hamburger');
  const nl = document.getElementById('navLinks');
  if(hb && nl) hb.addEventListener('click', ()=>nl.classList.toggle('open'));
  document.addEventListener('click', e=>{
    if(!e.target.closest('.user-menu')) document.getElementById('userDropdown')?.classList.remove('show');
  });
});

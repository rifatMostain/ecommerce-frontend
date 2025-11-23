// Frontend Store Demo – Dynamic rendering & local state
(() => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Year footer
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme toggle
  const themeToggle = $('#theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  updateThemeIcon();
  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
    updateThemeIcon();
  });
  function updateThemeIcon() {
    if (!themeToggle) return;
    themeToggle.textContent = root.getAttribute('data-theme') === 'light' ? '🌙' : '☀️';
  }

  // Mobile nav toggle
  const navToggle = $('.nav-toggle');
  const navLinks = $('.nav-links');
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Product data (static mock)
  const products = [
    { id: 1, name: 'Aurora Lamp', price: 29.99, img: 'https://picsum.photos/seed/lamp/400' },
    { id: 2, name: 'Canvas Backpack', price: 54.5, img: 'https://picsum.photos/seed/bag/400' },
    { id: 3, name: 'Ceramic Mug', price: 14.25, img: 'https://picsum.photos/seed/mug/400' },
    { id: 4, name: 'Wireless Earbuds', price: 89.0, img: 'https://picsum.photos/seed/earbuds/400' },
    { id: 5, name: 'Travel Bottle', price: 19.99, img: 'https://picsum.photos/seed/bottle/400' },
    { id: 6, name: 'Desk Plant', price: 11.75, img: 'https://picsum.photos/seed/plant/400' },
    { id: 7, name: 'Notebook Set', price: 9.5, img: 'https://picsum.photos/seed/notebook/400' },
    { id: 8, name: 'Gaming Mouse', price: 34.95, img: 'https://picsum.photos/seed/mouse/400' }
  ];

  // State
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  let user = localStorage.getItem('demoUser') || null;

  // Elements
  const grid = $('#products-grid');
  const noResults = $('#no-results');
  const searchInput = $('#search');
  const cartIndicator = $('#cart-indicator');
  const cartItemsEl = $('#cart-items');
  const cartTotalEl = $('#cart-total');
  const cartClearBtn = $('#cart-clear');
  const greetingEl = $('#user-greeting');
  const authLink = $('#auth-link');

  // Render products
  function renderProducts(list) {
    if (!grid) return;
    grid.textContent = '';
    list.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card-product';
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <h3 class="product-name">${p.name}</h3>
        <div class="price">$${p.price.toFixed(2)}</div>
        <div class="btn-row">
          <button class="btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add</button>
          <button class="btn btn-outline" data-view="${p.id}" aria-label="Preview ${p.name}">View</button>
        </div>`;
      grid.appendChild(card);
    });
  }

  // Initial render
  if (grid) renderProducts(products);
  updateCartUI();
  updateAuthUI();

  // Search filtering
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(q));
    renderProducts(filtered);
    if (noResults) noResults.hidden = filtered.length !== 0;
  });

  // Delegated events for product buttons
  grid?.addEventListener('click', e => {
    const t = e.target;
    if (t.matches('[data-add]')) {
      const id = Number(t.getAttribute('data-add'));
      addToCart(id);
      t.textContent = 'Added';
      setTimeout(() => (t.textContent = 'Add'), 1000);
    } else if (t.matches('[data-view]')) {
      const id = Number(t.getAttribute('data-view'));
      const product = products.find(p => p.id === id);
      if (product) alert(`${product.name}\n$${product.price.toFixed(2)}`);
    }
  });

  // Cart logic
  function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    cart.push({ id: product.id, added: Date.now() });
    persistCart();
    updateCartUI();
  }
  function removeFromCart(idx) {
    cart.splice(idx, 1);
    persistCart();
    updateCartUI();
  }
  function clearCart() {
    cart.length = 0;
    persistCart();
    updateCartUI();
  }
  function persistCart() { localStorage.setItem('cart', JSON.stringify(cart)); }

  cartItemsEl?.addEventListener('click', e => {
    const t = e.target;
    if (t.matches('[data-remove]')) {
      const idx = Number(t.getAttribute('data-remove'));
      removeFromCart(idx);
    }
  });
  cartClearBtn?.addEventListener('click', () => clearCart());

  function updateCartUI() {
    if (!cartItemsEl || !cartTotalEl || !cartIndicator) return;
    cartItemsEl.textContent = '';
    cart.forEach((item, i) => {
      const product = products.find(p => p.id === item.id);
      if (!product) return;
      const line = document.createElement('div');
      line.className = 'cart-line';
      line.innerHTML = `<span class="cart-line-name">${product.name}</span>
        <span class="cart-line-price">$${product.price.toFixed(2)}</span>
        <button class="cart-line-remove" data-remove="${i}" aria-label="Remove ${product.name} from cart">×</button>`;
      cartItemsEl.appendChild(line);
    });
    const total = cart.reduce((sum, item) => {
      const p = products.find(pp => pp.id === item.id); return sum + (p ? p.price : 0);
    }, 0);
    cartTotalEl.textContent = `$${total.toFixed(2)}`;
    cartIndicator.textContent = String(cart.length);
    if (cartClearBtn) cartClearBtn.disabled = cart.length === 0;
  }

  // Auth logic (demo)
  function updateAuthUI() {
    if (!authLink || !greetingEl) return;
    if (user) {
      authLink.textContent = 'Logout';
      authLink.href = '#logout';
      greetingEl.textContent = `Welcome, ${user}`;
      authLink.addEventListener('click', handleLogout);
    } else {
      authLink.textContent = 'Login';
      authLink.href = 'login.html';
      greetingEl.textContent = '';
      authLink.removeEventListener('click', handleLogout);
    }
  }
  function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('demoUser');
    user = null;
    updateAuthUI();
  }

  // Login page
  const loginForm = $('#login-form');
  if (loginForm) {
    const msg = $('#login-msg');
    const passInput = $('#password');
    const togglePass = $('#toggle-pass');
    togglePass?.addEventListener('click', () => {
      if (!passInput) return;
      const isMasked = passInput.type === 'password';
      passInput.type = isMasked ? 'text' : 'password';
      togglePass.textContent = isMasked ? 'Hide' : 'Show';
    });
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const username = $('#username').value.trim();
      const password = passInput.value.trim();
      if (!username || !password) {
        msg.textContent = 'Fill in all fields.'; msg.className = 'msg error'; return;
      }
      localStorage.setItem('demoUser', username);
      user = username;
      msg.textContent = 'Login successful. Redirecting…';
      msg.className = 'msg success';
      setTimeout(() => { window.location.href = 'index.html'; }, 850);
    });
  }
})();

// Basic storefront interactivity
(function() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
  }

  // Cart logic (client-only demo)
  const cart = JSON.parse(localStorage.getItem('demoCart') || '[]');
  function saveCart() { localStorage.setItem('demoCart', JSON.stringify(cart)); }
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      cart.push({ name, added: Date.now() });
      saveCart();
      btn.textContent = 'Added';
      setTimeout(() => (btn.textContent = 'Add to Cart'), 1200);
    });
  });

  // Auth simulation
  const authLink = document.getElementById('auth-link');
  let currentUser = localStorage.getItem('demoUser');
  function updateAuthUI() {
    if (authLink) {
      if (currentUser) {
        authLink.textContent = 'Logout';
        authLink.href = '#logout';
        authLink.addEventListener('click', handleLogout);
      } else {
        authLink.textContent = 'Login';
        authLink.href = 'login.html';
        authLink.removeEventListener('click', handleLogout);
      }
    }
  }
  function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('demoUser');
    currentUser = null;
    updateAuthUI();
    window.location.href = 'index.html';
  }

  updateAuthUI();

  // Login form handling
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    const msg = document.getElementById('login-msg');
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      if (!username || !password) {
        msg.textContent = 'Please fill in all fields.';
        msg.className = 'msg error';
        return;
      }
      // Simulated auth success
      localStorage.setItem('demoUser', username);
      currentUser = username;
      msg.textContent = 'Login successful! Redirecting...';
      msg.className = 'msg success';
      setTimeout(() => { window.location.href = 'index.html'; }, 900);
    });
  }
})();

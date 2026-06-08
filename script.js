// Dark mode toggle
const toggle = document.getElementById('darkToggle');
const html = document.documentElement;
html.setAttribute('data-theme', localStorage.getItem('theme') || 'light');
toggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Hamburger menu
document.getElementById('hamburger').addEventListener('click', () =>
  document.getElementById('mobileNav').classList.toggle('open'));

function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
}

// Combo tabs
function switchTab(id, btn) {
  document.querySelectorAll('.combo-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.combo-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  btn.classList.add('active');
}

// Order modal
const modal = document.getElementById('orderModal');

function showOrderModal(item) {
  document.getElementById('modalMsg').textContent =
    `Your order for "${item}" has been received. We'll prepare it fresh just for you! 🍽️`;
  modal.classList.add('show');
}

function closeModal() {
  modal.classList.remove('show');
}

modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

// Scroll reveal
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

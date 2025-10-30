// Profile dropdown
const profileIcon = document.getElementById('profileIcon');
const profileDropdown = document.getElementById('profileDropdown');

profileIcon.addEventListener('click', () => {
  profileDropdown.classList.toggle('show-menu');
});

window.addEventListener('click', (e) => {
  if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
    profileDropdown.classList.remove('show-menu');
  }
});

// Wishlist
const wishlistBtns = document.querySelectorAll('.wishlist-btn');
const wishlistCount = document.getElementById('wishlistCount');
let wishlistTotal = 0;

wishlistBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    wishlistTotal += btn.classList.contains('active') ? 1 : -1;
    wishlistCount.textContent = wishlistTotal;
  });
});

// Cart
const addBtns = document.querySelectorAll('.add-btn');
const cartCount = document.getElementById('cartCount');
let cartTotal = 0;

addBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    cartTotal++;
    cartCount.textContent = cartTotal;
  });
});

// Dropdown Category Filter
const categoryFilter = document.getElementById('categoryFilter');
const productCards = document.querySelectorAll('.product-card');

categoryFilter.addEventListener('change', () => {
  const selected = categoryFilter.value;
  productCards.forEach(card => {
    if (selected === 'all' || card.dataset.category === selected) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});

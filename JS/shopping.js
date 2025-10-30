
    const addButtons = document.querySelectorAll('.add-btn');
    const cartCount = document.getElementById('cartCount');
    let cartTotal = 0;

    addButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        cartTotal++;
        cartCount.textContent = cartTotal;
      });
    });

    // Wishlist Function
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    const wishlistCount = document.getElementById('wishlistCount');
    let wishlistTotal = 0;

    wishlistBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        if (btn.classList.contains('active')) {
          wishlistTotal++;
        } else {
          wishlistTotal--;
        }
        wishlistCount.textContent = wishlistTotal;
      });
    });

    // Profile dropdown toggle
    const profileIcon = document.getElementById('profileIcon');
    const profileDropdown = document.getElementById('profileDropdown');
    const bellIcon = document.getElementById('bellIcon');
    const notificationPopup = document.getElementById('notificationPopup');

    profileIcon.addEventListener('click', () => {
      profileDropdown.classList.toggle('show-dropdown');
      notificationPopup.style.display = 'none';
    });

    bellIcon.addEventListener('click', () => {
      notificationPopup.style.display = notificationPopup.style.display === 'flex' ? 'none' : 'flex';
      profileDropdown.classList.remove('show-dropdown');
    });

    window.addEventListener('click', (e) => {
      if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target) &&
          !bellIcon.contains(e.target) && !notificationPopup.contains(e.target)) {
        profileDropdown.classList.remove('show-dropdown');
        notificationPopup.style.display = 'none';
      }
    });
  
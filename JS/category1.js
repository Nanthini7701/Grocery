  // Sidebar toggle
    const openFilter = document.getElementById('openFilter');
    const sidebar = document.getElementById('filterSidebar');
    const overlay = document.getElementById('overlay');
    openFilter.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      overlay.classList.toggle('active');
    });
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
    });

    // Wishlist & Cart Logic
    let wishlist = 0, cart = 0;
    const wishlistCount = document.getElementById('wishlistCount');
    const cartCount = document.getElementById('cartCount');

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        wishlist += btn.classList.contains('active') ? 1 : -1;
        wishlistCount.textContent = wishlist;
      });
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.textContent = "Added ✓";
        btn.disabled = true;
        cart++;
        cartCount.textContent = cart;
      });
    });
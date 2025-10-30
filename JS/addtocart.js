  let cartCount = 0;
    let wishCount = 0;

    const cartBadge = document.getElementById("cartCount");
    const wishBadge = document.getElementById("wishlistCount");

    // --- Add to Cart Button ---
    document.querySelectorAll(".add-btn, .btn-addcart").forEach(btn => {
      btn.addEventListener("click", () => {
        cartCount++;
        cartBadge.textContent = cartCount;
      });
    });

    // --- Wishlist Heart Button ---
    document.querySelectorAll(".wishlist-btn").forEach(heart => {
      heart.addEventListener("click", () => {
        heart.classList.toggle("active");
        if (heart.classList.contains("active")) {
          wishCount++;
        } else {
          wishCount--;
        }
        wishBadge.textContent = wishCount;
      });
    });
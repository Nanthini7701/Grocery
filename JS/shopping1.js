
  const bellIcon = document.querySelector('.notification-icon');
  const popup = document.getElementById('notificationPopup');

  bellIcon.addEventListener('click', () => {
    popup.style.display = (popup.style.display === 'block') ? 'none' : 'block';
  });

  // Close popup if clicked outside
  window.addEventListener('click', (e) => {
    if (!popup.contains(e.target) && !bellIcon.contains(e.target)) {
      popup.style.display = 'none';
    }
  });


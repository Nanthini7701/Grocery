// Popup function
function showPopup(message) {
  const popup = document.getElementById("popupBox");
  const popupText = document.getElementById("popupText");

  popupText.textContent = message;
  popup.style.display = "block";

  setTimeout(() => {
    popup.style.display = "none";
  }, 2500);
}

// Event listeners
document.getElementById("downloadInvoiceBtn").addEventListener("click", () => {
  showPopup("Invoice downloaded successfully!");
});

document.getElementById("trackOrderBtn").addEventListener("click", () => {
  showPopup("Tracking order in progress...");
});

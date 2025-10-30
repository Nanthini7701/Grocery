const chooseBtn = document.getElementById("choosePaymentBtn");
const dropdownMenu = document.getElementById("dropdownMenu");
const paymentDetails = document.getElementById("paymentDetails");
const successBox = document.getElementById("successBox");
const confirmBtn = document.getElementById("confirmPaymentBtn");

chooseBtn.addEventListener("click", () => {
  dropdownMenu.style.display =
    dropdownMenu.style.display === "block" ? "none" : "block";
});

function showPayment(type) {
  dropdownMenu.style.display = "none";
  paymentDetails.style.display = "block";
}

confirmBtn.addEventListener("click", () => {
  paymentDetails.style.display = "none";
  successBox.style.display = "block";
});

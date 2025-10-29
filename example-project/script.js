// Display the current load time
function displayLoadTime() {
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  const dateString = now.toLocaleDateString();
  document.getElementById(
    "loadTime"
  ).textContent = `${dateString} ${timeString}`;
}

// Show a success message when button is clicked
function showMessage() {
  const messageEl = document.getElementById("message");
  messageEl.textContent =
    "✨ Success! JavaScript is working correctly. Your static files are being served properly.";
  messageEl.classList.add("show");

  // Hide message after 5 seconds
  setTimeout(() => {
    messageEl.classList.remove("show");
  }, 5000);
}

// Run on page load
window.addEventListener("DOMContentLoaded", () => {
  displayLoadTime();
  console.log("🚀 Example project loaded successfully!");
  console.log("All assets are working: HTML, CSS, and JavaScript");
});

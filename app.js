const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const formMessage = document.getElementById("formMessage");

function showMessage(type, text) {
  formMessage.className = `message ${type}`;
  formMessage.textContent = text;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showMessage("error", "Please fill in all fields.");
    return;
  }

  if (!isValidEmail(email)) {
    showMessage("error", "Please enter a valid email address.");
    return;
  }

  if (password.length < 6) {
    showMessage("error", "Password must be at least 6 characters.");
    return;
  }

  showMessage("success", "Login successful! Redirecting...");

  setTimeout(function () {
    loginForm.reset();
    showMessage("", "");
  }, 1800);
});

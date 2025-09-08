// Form.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop form from submitting immediately

    // Collect input values
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const gender = form.querySelector("input[name='gender']:checked");
    const address = document.getElementById("address").value.trim();
    const location = document.getElementById("location").value;

    // Reset message styles
    message.textContent = "";
    message.classList.remove("success", "error");

    // Validation checks
    if (!username) {
      showMessage("Username is required.", "error");
      return;
    }

    if (!validateEmail(email)) {
      showMessage("Please enter a valid email address.", "error");
      return;
    }

    if (password.length < 6) {
      showMessage("Password must be at least 6 characters long.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.", "error");
      return;
    }

    if (!gender) {
      showMessage("Please select your gender.", "error");
      return;
    }

    if (!address) {
      showMessage("Address is required.", "error");
      return;
    }

    if (!location) {
      showMessage("Please select your location.", "error");
      return;
    }

    // If all validations pass
    showMessage("Signup successful! 🎉", "success");
    form.reset();
  });

  // Utility function to show messages
  function showMessage(msg, type) {
    message.textContent = msg;
    message.classList.add(type);
    message.focus(); // ensures screen reader announces the message
  }

  // Simple email regex validation
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }
});

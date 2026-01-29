const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
  input.classList.add("error-input");
  input.classList.remove("success-input");
}

function showSuccess(input) {
  const error = input.nextElementSibling;
  error.textContent = "";
  input.classList.add("success-input");
  input.classList.remove("error-input");
}

function checkName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    return false;
  }
  showSuccess(nameInput);
  return true;
}

function checkEmail() {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(emailInput.value)) {
    showError(emailInput, "Invalid email format");
    return false;
  }
  showSuccess(emailInput);
  return true;
}

function checkPassword() {
  if (passwordInput.value.length < 6) {
    showError(passwordInput, "Password must be at least 6 characters");
    return false;
  }
  showSuccess(passwordInput);
  return true;
}

function checkConfirmPassword() {
  if (passwordInput.value !== confirmPasswordInput.value) {
    showError(confirmPasswordInput, "Passwords do not match");
    return false;
  }
  showSuccess(confirmPasswordInput);
  return true;
}

/* Real-time validation */
nameInput.addEventListener("keyup", checkName);
emailInput.addEventListener("keyup", checkEmail);
passwordInput.addEventListener("keyup", checkPassword);
confirmPasswordInput.addEventListener("keyup", checkConfirmPassword);

/* Form submit */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isValid =
    checkName() & checkEmail() & checkPassword() & checkConfirmPassword();

  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

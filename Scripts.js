const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const successMsg = document.getElementById("success");

// Show error
function showError(input, message) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");

  small.innerText = message;
  input.classList.add("error");
  input.classList.remove("success");
}

// Show success
function showSuccess(input) {
  const formControl = input.parentElement;
  const small = formControl.querySelector("small");

  small.innerText = "";
  input.classList.add("success");
  input.classList.remove("error");
}

// Email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Phone validation
function isValidPhone(phone) {
  return /^[0-9]{10}$/.test(phone);
}

// Validate inputs
function validateInput(input) {
  const value = input.value.trim();

  if (value === "") {
    showError(input, "Field is required");
    return false;
  }

  if (input.id === "email" && !isValidEmail(value)) {
    showError(input, "Invalid email");
    return false;
  }

  if (input.id === "phone" && !isValidPhone(value)) {
    showError(input, "Enter 10-digit number");
    return false;
  }

  if (input.id === "password" && value.length < 6) {
    showError(input, "Min 6 characters");
    return false;
  }

  showSuccess(input);
  return true;
}

// Real-time validation
[name, email, phone, password].forEach((input) => {
  input.addEventListener("blur", () => validateInput(input));
  input.addEventListener("input", () => validateInput(input));
});

// Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isNameValid = validateInput(name);
  const isEmailValid = validateInput(email);
  const isPhoneValid = validateInput(phone);
  const isPasswordValid = validateInput(password);

  if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
    successMsg.innerText = "Form submitted successfully!";
    form.reset();
  } else {
    successMsg.innerText = "";
  }
});
import Validator from "./validator.js";

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const sliderButton = document.getElementById("slider-button");

  // Dynamically updating button text when the slider value changes
  slider.addEventListener("input", () => {
    const value = slider.value;
    const max = slider.max;
    const percentage = (value / max) * 100;

    // Text buttons without brackets
    sliderButton.textContent = value;

    // Update the gradient for the slider
    slider.style.background = `linear-gradient(to right, #D64200 ${percentage}%, #ccc ${percentage}%)`;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("source_of_income");
  const upArrow = document.querySelector(".arrow.up");
  const downArrow = document.querySelector(".arrow.down");

  upArrow.addEventListener("click", () => {
    if (select.selectedIndex > 0) {
      select.selectedIndex -= 1;
    }
  });

  downArrow.addEventListener("click", () => {
    if (select.selectedIndex < select.options.length - 1) {
      select.selectedIndex += 1;
    }
  });
});

// Form Validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("age").value;
    const gender = document.querySelector("input[name='gender']:checked");

    if (!Validator.isValidName(firstName)) {
      alert("First name must be at least 3 characters long");
      return;
    }

    if (!Validator.isValidName(lastName)) {
      alert("Last name must be at least 3 characters long");
      return;
    }

    if (!Validator.isEmail(email)) {
      alert("Invalid email format");
      return;
    }

    if (!Validator.isValidPassword(password)) {
      alert(
        "Password must be at least 8 characters long, contain one uppercase letter, one digit, and one special character."
      );
      return;
    }
    if (!Validator.isPasswordMatch(password, confirmPassword)) {
      alert("Passwords do not match");
      return;
    }

    if (!Validator.isValidAge(age)) {
      alert("Age must be at least 18");
      return;
    }

    if (!Validator.isGenderSelect(gender)) {
      alert("Please select a gender");
      return;
    }

    alert("Form submitted successfully!");
  });
});

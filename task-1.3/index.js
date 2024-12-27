document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const sliderButton = document.getElementById("slider-button");

  // Update button text dynamically when slider value changes
  slider.addEventListener("input", () => {
    const value = slider.value; // Current slider value
    const max = slider.max; // Maximum slider value
    const percentage = (value / max) * 100; // Percentage filled

    // Update button text without brackets
    sliderButton.textContent = value;

    // Update gradient for slider
    slider.style.background = `linear-gradient(to right, #D64200 ${percentage}%, #ccc ${percentage}%)`;
  });
});

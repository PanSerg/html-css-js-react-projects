document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const sliderButton = document.getElementById("slider-button");

  // Update button text dynamically when slider value changes
  slider.addEventListener("input", () => {
    sliderButton.textContent = `(${slider.value}К)`;
  });

  // Handle button click
  sliderButton.addEventListener("click", () => {
    alert(`Selected Value: ${slider.value}`);
  });
});

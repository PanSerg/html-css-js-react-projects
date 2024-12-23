document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const sliderValue = document.getElementById("slider-value");
  const sliderButton = document.getElementById("slider-button");

  // Update the displayed value when the slider changes
  slider.addEventListener("input", () => {
    sliderValue.textContent = `Value: ${slider.value}`;
  });

  // Handle button click
  sliderButton.addEventListener("click", () => {
    alert(`Selected Value: ${slider.value}`);
  });
});

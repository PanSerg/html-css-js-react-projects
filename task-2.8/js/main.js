const slider = document.getElementById("slider");
const sliderValue = document.getElementById("slider-value");

slider.addEventListener("input", updateSliderStyle);

function updateSliderStyle() {
  const min = Number(slider.min);
  const max = Number(slider.max);
  const val = Number(slider.value);

  sliderValue.textContent = `Value: $${val}`;

  const percent = ((val - min) / (max - min)) * 100;

  slider.style.background = `linear-gradient(to right, #D64200 ${percent}%, #e6e6e6 ${percent}%)`;
}

updateSliderStyle();

const button = document.getElementById("btn");
const colorSpan = document.querySelector(".colorSpan");

const colors = [
  "#FF5733",
  "#F9FF33",
  "#3371FF",
  "green",
  "red",
  "rgb(85, 255, 51)",
];

button.addEventListener("click", () => {
  let hexColor = colors[getRandomHexColor()];
  document.body.style.backgroundColor = hexColor;
  colorSpan.textContent = hexColor;
  colorSpan.style.color = hexColor;
});

function getRandomHexColor() {
  return Math.floor(Math.random() * colors.length);
}

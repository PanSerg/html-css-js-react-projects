const button = document.getElementById("btn");
const colorSpan = document.querySelector(".colorSpan");

button.addEventListener("click", () => {
  let hexColor = getRandomHexColor();

  document.body.style.backgroundColor = hexColor;
  colorSpan.textContent = hexColor;
  colorSpan.style.color = hexColor;
});

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`;
}

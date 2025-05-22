const burgerMenu = document.querySelector(".menu");
const burgerOverlay = document.querySelector(".burger-overlay");
const closeBtn = document.querySelector(".burger-close");
const header = document.querySelector(".header");

// burger-menu__________________________
burgerMenu.addEventListener("click", () => {
  burgerOverlay.classList.remove("hidden");
  header.classList.add("burger-open");
});

closeBtn.addEventListener("click", () => {
  burgerOverlay.classList.add("hidden");
  header.classList.remove("burger-open");
});

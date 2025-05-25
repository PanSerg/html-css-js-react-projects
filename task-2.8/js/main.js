document.addEventListener("DOMContentLoaded", () => {
  const burgerMenu = document.querySelector(".menu");
  const burgerOverlay = document.querySelector(".burger-overlay");
  const closeBtn = document.querySelector(".burger-close");
  const header = document.querySelector(".header");
  const basketIcon = document.querySelector(".basket");
  const cardOverlay = document.querySelector(".cart-overlay");
  const closeBasket = document.querySelector(".burger-close-bag");

  // burger-menu
  burgerMenu.addEventListener("click", () => {
    burgerOverlay.classList.remove("hidden");
    header.classList.add("burger-open");
  });

  closeBtn.addEventListener("click", () => {
    burgerOverlay.classList.add("hidden");
    header.classList.remove("burger-open");
  });

  // bag-menu
  basketIcon.addEventListener("click", () => {
    cardOverlay.classList.remove("hidden-bag");
    header.classList.add("basket-open");
  });

  closeBasket.addEventListener("click", () => {
    cardOverlay.classList.add("hidden-bag");
    header.classList.remove("basket-open");
  });
});

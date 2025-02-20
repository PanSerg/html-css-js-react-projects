document.addEventListener("DOMContentLoaded", function () {
  const menu = document.querySelector(".header__menu");
  const overlay = document.querySelector(".menu-overlay");
  const body = document.querySelector("body");
  const menuItems = document.querySelectorAll(".header__item");
  const closeMenuBtn = document.querySelector(".close-menu");

  // Open menu
  document
    .querySelector(".container .logo-text")
    .addEventListener("click", function () {
      menu.classList.add("active");
      overlay.classList.add("active");
      body.classList.add("menu-open");
    });

  // Close menu
  closeMenuBtn.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  function closeMenu() {
    menu.classList.remove("active");
    overlay.classList.remove("active");
    body.classList.remove("menu-open");

    // remove the active style from all menu items
    menuItems.forEach((item) => item.classList.remove("active"));
  }

  menuItems.forEach((item) => {
    item.addEventListener("click", function (event) {
      event.preventDefault();

      menuItems.forEach((el) => el.classList.remove("active"));

      this.classList.add("active");
    });
  });
});

// Carousel
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  let currentIndex = 0;

  const updateSlide = (newIndex) => {
    slides[currentIndex].removeAttribute("data-active");
    slides[newIndex].setAttribute("data-active", "");
    currentIndex = newIndex;
  };

  const handleTextChange = (offset) => {
    let newIndex = currentIndex + offset;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;
    updateSlide(newIndex);
  };

  document
    .querySelector(".carousel-btn.next")
    .addEventListener("click", () => handleTextChange(1));
  document
    .querySelector(".carousel-btn.prev")
    .addEventListener("click", () => handleTextChange(-1));
});

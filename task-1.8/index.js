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

// Automatic closing of the menu when the screen is reduced

window.addEventListener("resize", function () {
  const menu = document.querySelector(".header__menu");
  const body = document.querySelector("body");
  const overlay = document.querySelector(".menu-overlay");

  if (window.innerWidth >= 767 && menu.classList.contains("active")) {
    menu.classList.remove("active");
    overlay.classList.remove("active");
    body.classList.remove("menu-open");
  }
});

// Carousel
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  let currentIndex = 0;
  let isAnimating = false;

  const updateSlide = (newIndex, direction) => {
    if (isAnimating) return; // Blocking repeated clicks during animation
    isAnimating = true;

    const currentSlide = slides[currentIndex];
    const nextSlide = slides[newIndex];

    // Move the active slide with animation to direction
    currentSlide.classList.add(
      direction === "next" ? "exit-left" : "exit-right"
    );

    setTimeout(() => {
      currentSlide.removeAttribute("data-active");
      currentSlide.classList.remove("exit-left", "exit-right"); // Cleaning up old classes

      // New slides
      nextSlide.setAttribute("data-active", "");
      nextSlide.classList.add(
        direction === "next" ? "enter-right" : "enter-left"
      );

      setTimeout(() => {
        nextSlide.classList.remove("enter-right", "enter-left");
        currentIndex = newIndex;
        isAnimating = false;
      }, 600);
    }, 600);
  };

  const handleTextChange = (offset) => {
    let newIndex = currentIndex + offset;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;
    updateSlide(newIndex, offset > 0 ? "next" : "prev");
  };

  document
    .querySelector(".carousel-btn.next")
    .addEventListener("click", () => handleTextChange(1));
  document
    .querySelector(".carousel-btn.prev")
    .addEventListener("click", () => handleTextChange(-1));
});

document.querySelector(".logo-text").getBoundingClientRect();

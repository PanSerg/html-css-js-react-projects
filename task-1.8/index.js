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

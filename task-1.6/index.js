// change color of link menu
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".header__text");

  function setActiveLink() {
    links.forEach((link) => link.parentElement.classList.remove("active"));

    const hash = window.location.hash;
    if (hash) {
      const activeLink = document.querySelector(`a[href="${hash}"]`);
      if (activeLink) {
        activeLink.parentElement.classList.add("active");
      }
    }
  }

  window.addEventListener("hashchange", setActiveLink);
  setActiveLink();
});

// burger-menu
document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".header__burger");
  const menu = document.querySelector(".header__menu");
  const logo = document.querySelector(".header__logo");
  const body = document.querySelector(".header__body");

  burger.addEventListener("click", function () {
    menu.classList.toggle("active");
    burger.classList.toggle("active");
    logo.classList.toggle("active");
    body.classList.toggle("active");
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let currentIndex = 0;

  // update slides
  function updateCarousel(index) {
    slides.forEach((slide, i) => {
      slide.style.display = i === index ? "block" : "none";
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
    // Updates to know which slide is currently active
    currentIndex = index;
  }

  // Event handlers for buttons and arrows
  document
    .querySelector(".carousel-button.next")
    .addEventListener("click", onNext);
  document
    .querySelector(".carousel-button.prev")
    .addEventListener("click", onPrev);

  function onNext() {
    let newIndex = currentIndex + 1;
    if (newIndex >= slides.length) newIndex = 0;
    updateCarousel(newIndex);
  }

  function onPrev() {
    let newIndex = currentIndex - 1;
    if (newIndex < 0) newIndex = slides.length - 1;
    updateCarousel(newIndex);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      updateCarousel(parseInt(this.dataset.index, 10));
    });
  });

  // first slide when loading
  updateCarousel(currentIndex);
});

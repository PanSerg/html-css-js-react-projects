// Animation of points
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slides li");
  const dots = document.querySelectorAll(".dot");
  let currentIndex = 0;

  // Updating the displayed slide and the active indicator (dot)
  function updateCarousel(index) {
    slides.forEach((slide, i) => {
      slide.style.display = i === index ? "block" : "none";
    });
    // Updating the active point
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    // Save the current index to know which slide is currently active
    currentIndex = index;
  }
  // Add an event handler to points
  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      const index = parseInt(this.dataset.index, 10);
      updateCarousel(index);
    });
  });

  // Show first slide by default
  updateCarousel(currentIndex);
});

const handleImageChange = (offset) => {
  const activeSlide = document.querySelector(".slides .slide[data-active]");
  const slides = [...document.querySelectorAll(".slides .slide")];
  const currentIndex = slides.indexOf(activeSlide);

  let newIndex = currentIndex + offset;
  if (newIndex < 0) newIndex = slides.length - 1;
  if (newIndex >= slides.length) newIndex = 0;

  slides[newIndex].dataset.active = true;
  delete activeSlide.dataset.active;
};

const onNext = () => handleImageChange(1);
const onPrev = () => handleImageChange(-1);

// document.addEventListener("DOMContentLoaded", function () {
//   const slides = document.querySelectorAll(".slide");
//   const dots = document.querySelectorAll(".dot");
//   let currentIndex = 0;

//   // update slides
//   function updateCarousel(index) {
//     slides.forEach((slide, i) => {
//       slide.style.display = i === index ? "block" : "none";
//     });

//     dots.forEach((dot, i) => {
//       dot.classList.toggle("active", i === index);
//     });
//     // Updates to know which slide is currently active
//     currentIndex = index;
//   }

//   // Event handlers for buttons and arrows
//   document
//     .querySelector(".carousel-button.next")
//     .addEventListener("click", onNext);
//   document
//     .querySelector(".carousel-button.prev")
//     .addEventListener("click", onPrev);

//   function onNext() {
//     let newIndex = currentIndex + 1;
//     if (newIndex >= slides.length) newIndex = 0;
//     updateCarousel(newIndex);
//   }

//   function onPrev() {
//     let newIndex = currentIndex - 1;
//     if (newIndex < 0) newIndex = slides.length - 1;
//     updateCarousel(newIndex);
//   }

//   dots.forEach((dot) => {
//     dot.addEventListener("click", function () {
//       updateCarousel(parseInt(this.dataset.index, 10));
//     });
//   });

//   // first slide when loading
//   updateCarousel(currentIndex);
// });

// Added dynamic rendering of slides from data in js (array with data)

document.addEventListener("DOMContentLoaded", function () {
  const slideData = [
    { src: "./img/autumn.jpg", alt: "autumn" },
    { src: "./img/spring.jpg", alt: "spring" },
    { src: "./img/summer.jpg", alt: "summer" },
    { src: "./img/winter.jpg", alt: "winter" },
  ];

  const slidesContainer = document.querySelector(".slides");
  const dotsContainer = document.querySelector(".controls");

  slidesContainer.innerHTML = "";
  dotsContainer.innerHTML = "";

  slideData.forEach((slide, index) => {
    // Create slide
    const slideElement = document.createElement("li");
    slideElement.classList.add("slide");
    if (index === 0) slideElement.setAttribute("data-active", "");
    slideElement.innerHTML = `<img src="${slide.src}" alt="${slide.alt}" class="picture" />`;
    slidesContainer.appendChild(slideElement);

    // Create dot
    const dotElement = document.createElement("button");
    dotElement.classList.add("dot");
    dotElement.dataset.index = index;
    if (index === 0) dotElement.classList.add("active");
    dotsContainer.appendChild(dotElement);
  });

  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let currentIndex = 0;
  let autoSlideInterval = 0;

  function updateCarousel(index) {
    slides.forEach((slide, i) => {
      slide.style.display = i === index ? "block" : "none";
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
    currentIndex = index;
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(() => {
      let newIndex = currentIndex + 1;
      if (newIndex >= slides.length) newIndex = 0;
      updateCarousel(newIndex);
    }, 3000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  document
    .querySelector(".carousel-button.next")
    .addEventListener("click", () => {
      let newIndex = currentIndex + 1;
      if (newIndex >= slides.length) newIndex = 0;
      updateCarousel(newIndex);
      resetAutoSlide();
    });

  document
    .querySelector(".carousel-button.prev")
    .addEventListener("click", () => {
      let newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = slides.length - 1;
      updateCarousel(newIndex);
      resetAutoSlide();
    });

  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      updateCarousel(parseInt(this.dataset.index, 10));
      resetAutoSlide();
    });
  });

  updateCarousel(currentIndex);
  startAutoSlide();
});

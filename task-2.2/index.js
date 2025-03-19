document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".navigation__item");
  const cards = document.querySelectorAll(".fox-example");

  let activeButton = null;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const isActive = button === activeButton;

      if (activeButton) {
        activeButton.classList.remove("active");
      }

      if (isActive) {
        activeButton = null;
        resetCards();
      } else {
        activeButton = button;
        activeButton.classList.add("active");

        const buttonText = button.textContent.trim().toLowerCase();

        cards.forEach((card) => {
          const cardTitle = card
            .querySelector(".about__fox")
            .textContent.trim()
            .toLowerCase();

          card.style.display = cardTitle.startsWith(buttonText)
            ? "flex"
            : "none";
        });
      }
    });
  });

  function resetCards() {
    cards.forEach((card) => {
      card.style.display = window.innerWidth >= 1200 ? "flex" : "flex";
    });
  }

  window.addEventListener("resize", resetCards);
});

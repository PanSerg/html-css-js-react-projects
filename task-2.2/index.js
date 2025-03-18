document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".navigation__item");
  const cards = document.querySelectorAll(".fox-example");

  let activeButton = null;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (activeButton) {
        activeButton.classList.remove("active");
      }

      activeButton = button;
      activeButton.classList.add("active");

      const buttonText = button.textContent.trim().toLowerCase();

      let found = false;

      cards.forEach((card) => {
        const cardTitle = card
          .querySelector(".about__fox")
          .textContent.trim()
          .toLowerCase();

        if (cardTitle.startsWith(buttonText)) {
          card.style.display = "flex";
          found = true;
        } else {
          card.style.display = "none";
        }
      });

      if (!found) {
        cards.forEach((card) => (card.style.display = "flex"));
      }
    });
  });
});

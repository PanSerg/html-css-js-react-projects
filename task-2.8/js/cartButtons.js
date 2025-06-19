export function attachAddToCartListeners(allItems, handleAddToCard) {
  const buttons = document.querySelectorAll(".fox-card-btn");
  buttons.forEach((button) => {
    // Remove previous handlers
    button.replaceWith(button.cloneNode(true));
  });

  const freshButtons = document.querySelectorAll(".fox-card-btn");
  freshButtons.forEach((button) => {
    // Add goods to the basket
    button.addEventListener("click", () => {
      const id = parseInt(button.dataset.id);
      const selectedItem = allItems.find((item) => item.id === id);

      if (selectedItem) {
        handleAddToCard(selectedItem);
      }
    });
    // Dynamic color for button
    button.addEventListener("mousedown", () => {
      button.classList.add("white-press");
    });
    button.addEventListener("mouseup", () => {
      button.classList.remove("white-press");
    });
    button.addEventListener("mouseleave", () => {
      button.classList.remove("white-press");
    });
  });
}

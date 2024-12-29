document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const sliderButton = document.getElementById("slider-button");

  // Динамическое обновление текста кнопки при изменении значения ползунка
  slider.addEventListener("input", () => {
    const value = slider.value; // Текущее значение ползунка
    const max = slider.max; // Максимальное значение
    const percentage = (value / max) * 100; // Процент заполнения

    // текст кнопок без скобок
    sliderButton.textContent = value;

    // Обновление градиента для слайдера
    slider.style.background = `linear-gradient(to right, #D64200 ${percentage}%, #ccc ${percentage}%)`;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("source_of_income");
  const upArrow = document.querySelector(".arrow.up");
  const downArrow = document.querySelector(".arrow.down");

  upArrow.addEventListener("click", () => {
    if (select.selectedIndex > 0) {
      select.selectedIndex -= 1;
    }
  });

  downArrow.addEventListener("click", () => {
    if (select.selectedIndex < select.options.length - 1) {
      select.selectedIndex += 1;
    }
  });
});

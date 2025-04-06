const input = document.querySelector(".input-block");
const clearBtn = document.querySelector(".clear-btn");

clearBtn.addEventListener("click", () => {
  input.value = "";
  input.focus();
});

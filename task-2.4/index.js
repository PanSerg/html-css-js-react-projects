document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");
  const sliderButton = document.getElementById("slider-button");

  // Динамическое обновление текста кнопки при изменении значения ползунка
  slider.addEventListener("input", () => {
    const value = slider.value;
    const max = slider.max;
    const percentage = (value / max) * 100;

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

// document.addEventListener("DOMContentLoaded", () => {
//   const form = document.querySelector(".form");

//   form.addEventListener("submit", formSend);

//   async function formSend(e) {
//     e.preventDefault();

//     let error = formValidate(form);
//   }

//   function formValidate(form) {
//     let error = 0;
//     let formReq = document.querySelectorAll(
//       "input._req, textarea._req, select._req"
//     );

//     for (let index = 0; index < formReq.length; index++) {
//       const input = formReq[index];
//       formRemoveError(input);

//       if (input.classList.contains("_email")) {
//         if (emailTest(input)) {
//           formAddError(input);
//           error++;
//         }
//       } else {
//         if (input.value === "") {
//           formAddError(input);
//           error++;
//         }
//       }
//     }
//   }
//   function formAddError(input) {
//     input.parentElement.classList.add("_error");
//     input.classList.add("_error");
//   }

//   function formRemoveError(input) {
//     input.parentElement.classList.remove("_error");
//     input.classList.remove("_error");
//   }
// });

// function emailTest(input) {
//   return !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(input.value);
// }

class Validator {
  static isEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
  }

  static isDate(date) {
    return !isNaN(Date.parse(date));
  }

  static isRequired(value) {
    return value.trim() !== "";
  }

  static isPasswordMatch(password, confirmPassword) {
    return password === confirmPassword;
  }

  static isValidAge(age, minAge = 18) {
    return !isNaN(age) && Number(age) >= minAge;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("age").value;

    if (!Validator.isEmail(email)) {
      alert("Invalid email format");
      return;
    }

    if (!Validator.isPasswordMatch(password, confirmPassword)) {
      alert("Passwords do not match");
      return;
    }

    if (!Validator.isValidAge(age)) {
      alert("Age must be at least 18");
      return;
    }

    alert("Form submitted successfully!");
  });
});

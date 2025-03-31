class Validator {
  static isEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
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

  static isValidName(name) {
    return name.trim().length >= 3;
  }

  static isValidPassword(password) {
    const passwordPattern =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=\-[\]{};:'",.<>?/\\|`~]).{8,}$/;
    return passwordPattern.test(password);
  }

  static isGenderSelect(gender) {
    return gender !== null;
  }

  // Expected Format: 'DD-MM-YYYY'
  static isDate(dateStr) {
    const datePattern = /^(\d{2})-(\d{2})-(\d{4})$/;
    const match = dateStr.match(datePattern);

    if (!match) {
      alert("Invalid date format. Expected 'DD-MM-YYYY'");
    }

    let [_, day, month, year] = match;
    day = parseInt(day, 10);
    month = parseInt(month, 10);
    year = parseInt(year, 10);

    const date = new Date(year, month - 1, day); // correcting month - 1

    if (
      date.getFullYear() !== year ||
      date.getMonth() + 1 !== month || // add +1 to return to range 1-12
      date.getDate() !== day
    ) {
      alert("A non-existent date was selected.");
    }
    return true;
  }
}
// console.log(Validator.isDate("31-03-2025"));

export default Validator;

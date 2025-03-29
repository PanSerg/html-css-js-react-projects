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
}

export default Validator;

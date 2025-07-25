import { useRef, useState } from "react";
import styles from "./Form.module.css";
import SubmitButton from "./SubmitButton";
import CustomCheckbox from "../CustomCheckbox";
import EyeOpenIcon from "../../assets/eye-open.svg";
import EyeClosedIcon from "../../assets/eye-closed.svg";

const UncontrolledForm = () => {
  const usernameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const validateUsername = (value) => {
    if (value.length < 3) return "Username must be at least 3 characters";
    if (!/^[a-zA-Z0-9]+$/.test(value)) return "Alphabets and number only";
    if (value.toLowerCase() === "admin")
      return "An account using this username already exists.";
    return "";
  };

  const validateEmail = (value) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (value) => {
    if (value.length < 8) return "Password must contain at least 8 symbols";
    return "";
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let error = "";

    switch (name) {
      case "username":
        error = validateUsername(value.trim());
        break;
      case "email":
        error = validateEmail(value.trim());
        break;
      case "password":
        error = validatePassword(value);
        if (confirmPasswordRef.current.value !== "") {
          const confirmError =
            value !== confirmPasswordRef.current.value
              ? "Passwords do not match"
              : "";
          setErrors((prev) => ({
            ...prev,
            confirmPassword: confirmError,
          }));
        }
        break;
      case "confirmPassword":
        error =
          value !== passwordRef.current.value ? "Passwords do not match" : "";
        break;
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const username = usernameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;
    const confirmPassword = confirmPasswordRef.current.value;

    const newErrors = {
      username: validateUsername(username),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword:
        password !== confirmPassword ? "Passwords do not match" : "",
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((error) => error);

    if (hasErrors || !agreed) return;

    alert("Registration successful!");

    e.target.reset();
    setAgreed(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setErrors({ username: "", email: "", password: "", confirmPassword: "" });
  };

  const usernameErrorClass = `${styles.errorText} ${
    errors.username ? "" : styles.hidden
  }`;

  const emailErrorClass = `${styles.errorText} ${
    !errors.email ? styles.hidden : ""
  }`;

  const passwordErrorClass = `${styles.errorText} ${
    errors.password ? "" : styles.hidden
  }`;

  const confirmPasswordErrorClass = `${styles.errorText} ${
    errors.confirmPassword ? "" : styles.hidden
  }`;

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.formWrapper}
      autoComplete="off"
    >
      <label className={styles.title}>Username*</label>
      <input
        ref={usernameRef}
        name="username"
        type="text"
        onChange={handleInputChange}
        placeholder="Enter your username"
        className={`${styles.formInput} ${
          errors.username ? styles.inputError : ""
        }`}
        required
      />
      <p className={usernameErrorClass}>{errors.username || " "}</p>

      <label className={styles.title}>Email*</label>
      <input
        ref={emailRef}
        name="email"
        type="text"
        onChange={handleInputChange}
        placeholder="Enter your email"
        className={`${styles.formInput} ${
          errors.email ? styles.inputError : ""
        }`}
        required
      />
      <p className={emailErrorClass}>{errors.email || " "}</p>

      <label className={styles.title}>Password*</label>
      <div className={styles.passwordWrapper}>
        <input
          ref={passwordRef}
          name="password"
          onChange={handleInputChange}
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className={`${styles.formInput} ${
            errors.password ? styles.inputError : ""
          }`}
          required
        />
        <img
          src={showPassword ? EyeOpenIcon : EyeClosedIcon}
          alt="Toggle visibility"
          onClick={togglePasswordVisibility}
          className={styles.eyeIcon}
        />
        <p className={passwordErrorClass}>{errors.password || " "}</p>
      </div>
      <label className={styles.title}>Confirm password* </label>
      <div className={styles.passwordWrapper}>
        <input
          ref={confirmPasswordRef}
          name="confirmPassword"
          onChange={handleInputChange}
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Enter your password"
          className={`${styles.formInput} ${
            errors.confirmPassword ? styles.inputError : ""
          }`}
          required
        />
        <img
          src={showConfirmPassword ? EyeOpenIcon : EyeClosedIcon}
          alt="Toggle visibility"
          onClick={toggleConfirmPasswordVisibility}
          className={styles.eyeIcon}
        />
      </div>
      <p className={confirmPasswordErrorClass}>
        {errors.confirmPassword || " "}
      </p>
      <CustomCheckbox
        name="agree"
        label="I agree to the terms and conditions"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
      />
      <SubmitButton>Register</SubmitButton>
      <small className={styles.requiredText}>*Required the field</small>
    </form>
  );
};

export default UncontrolledForm;

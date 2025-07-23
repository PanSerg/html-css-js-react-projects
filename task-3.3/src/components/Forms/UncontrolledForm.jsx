import { useRef, useState } from "react";
import styles from "./Form.module.css";
import SubmitButton from "./SubmitButton";
import CustomCheckbox from "../CustomCheckbox";
import EyeOpenIcon from "../../assets/eye-open.svg";
import EyeClosedIcon from "../../assets/eye-closed.svg";

const UncontrolledForm = () => {
  const usernameRef = useRef();
  const emailREf = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const [agreed, setAgreed] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [usernameError, setUsernameError] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      username: usernameRef.current.value.trim(),
      email: emailREf.current.value.trim(),
      password: passwordRef.current.value,
      confirmPassword: confirmPasswordRef.current.value,
      agreed: e.target.elements.agree.checked,
    };
    console.log(e.target.elements);
    const usernameExamination = /^[a-zA-Z0-9]+$/;

    if (!usernameExamination.test(formData.username)) {
      setUsernameError("Alphabets and number only");
      return;
    }

    if (formData.username.toLowerCase() === "admin") {
      setUsernameError("An account using this username already exists.");
      return;
    }

    setUsernameError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Invalid email format.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!formData.agreed) {
      alert("You must agree to the terms and conditions.");
      return;
    }

    e.target.reset();
    setAgreed(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formWrapper}>
      <label className={styles.title}>Username*</label>
      <input
        ref={usernameRef}
        name="username"
        type="text"
        placeholder="Enter your username"
        className={`${styles.formInput} ${
          usernameError ? styles.inputError : ""
        }`}
        required
      />
      {usernameError && <p className={styles.errorText}>{usernameError}</p>}

      <label className={styles.title}>Email*</label>
      <input
        ref={emailREf}
        name="email"
        type="text"
        placeholder="Enter your email"
        className={styles.formInput}
        required
      />
      <label className={styles.title}>Password*</label>
      <div className={styles.passwordWrapper}>
        <input
          ref={passwordRef}
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className={styles.formInput}
          required
        />
        <img
          src={showPassword ? EyeOpenIcon : EyeClosedIcon}
          alt="Toggle visibility"
          onClick={togglePasswordVisibility}
          className={styles.eyeIcon}
        />
      </div>

      <label className={styles.title}>Confirm password* </label>
      <div className={styles.passwordWrapper}>
        <input
          ref={confirmPasswordRef}
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Enter your password"
          className={styles.formInput}
          required
        />
        <img
          src={showConfirmPassword ? EyeOpenIcon : EyeClosedIcon}
          alt="Toggle visibility"
          onClick={toggleConfirmPasswordVisibility}
          className={styles.eyeIcon}
        />
      </div>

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

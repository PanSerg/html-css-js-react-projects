import { useRef } from "react";
import styles from "./Form.module.css";
import SubmitButton from "./SubmitButton";

const UncontrolledForm = () => {
  const usernameRef = useRef();
  const emailREf = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const agreeRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      username: usernameRef.current.value.trim(),
      email: emailREf.current.value.trim(),
      password: passwordRef.current.value,
      confirmPassword: confirmPasswordRef.current.value,
      agreed: agreeRef.current.checked,
    };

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
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formWrapper}>
      <label className={styles.title}>Username*</label>
      <input
        ref={usernameRef}
        name="username"
        type="text"
        placeholder="Enter your username"
        className={styles.formInput}
        required
      />

      <label className={styles.title}>Email*</label>
      <input
        ref={emailREf}
        name="email*"
        type="text"
        placeholder="Enter your email"
        className={styles.formInput}
        required
      />

      <label className={styles.title}>Password*</label>
      <input
        ref={passwordRef}
        name="password"
        type="password"
        placeholder="Enter your password"
        className={styles.formInput}
        required
      />

      <label className={styles.title}>Confirm password* </label>
      <input
        ref={confirmPasswordRef}
        name="confirmPassword"
        type="password"
        placeholder="Enter your password"
        className={styles.formInput}
        required
      />
      <label className={styles.checkboxWrapper}>
        <input
          ref={agreeRef}
          type="checkbox"
          className={styles.checkboxInput}
        />
        <span className={styles.customCheckbox}></span>I agree to the terms and
        conditions
      </label>

      <SubmitButton>Register</SubmitButton>

      <small className={styles.requiredText}>*Required the field</small>
    </form>
  );
};

export default UncontrolledForm;

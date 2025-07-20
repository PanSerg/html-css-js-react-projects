import { useRef } from "react";
import styles from "./Form.module.css";

const UncontrolledForm = () => {
  const usernameRef = useRef();
  const emailREf = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const agreeRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      username: usernameRef.current.value,
      email: emailREf.current.value,
      password: passwordRef.current.value,
      confirmPassword: confirmPasswordRef.current.value,
      agreed: agreeRef.current.value,
    });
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
      <label className={styles.checkboxTitle}>
        <input ref={agreeRef} type="checkbox" />I agree to the terms and
        conditions
      </label>
      <button type="submit" className={styles.stylesBtn}>
        Register
      </button>
      <small className={styles.requiredText}>*Required the field</small>
    </form>
  );
};

export default UncontrolledForm;

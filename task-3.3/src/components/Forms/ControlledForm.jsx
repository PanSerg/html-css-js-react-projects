import { useState } from "react";
import styles from "../Forms/Form.module.css";
import CustomCheckbox from "../CustomCheckbox";
import SubmitButton from "./SubmitButton";

const initialFormState = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreed: false,
};

const ControlledForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { username, email, password, confirmPassword, agreed } = formData;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!username.trim()) {
      setError("Username is required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreed) {
      setError("You must agree to the terms.");
      return;
    }

    setFormData(initialFormState);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formWrapper}>
      <label className={styles.title}>Username*</label>
      <input
        name="username"
        type="text"
        placeholder="Enter your username"
        className={styles.formInput}
        required
        value={formData.username}
        onChange={handleChange}
      />

      <label className={styles.title}>Email*</label>
      <input
        name="email"
        type="text"
        placeholder="Enter your email"
        className={styles.formInput}
        required
        value={formData.email}
        onChange={handleChange}
      />

      <label className={styles.title}>Password*</label>
      <input
        name="password"
        type="password"
        placeholder="Enter your password"
        className={styles.formInput}
        required
        value={formData.password}
        onChange={handleChange}
      />

      <label className={styles.title}>Confirm password* </label>
      <input
        name="confirmPassword"
        type="password"
        placeholder="Enter your password"
        className={styles.formInput}
        required
        value={formData.confirmPassword}
        onChange={handleChange}
      />
      <CustomCheckbox
        name="agreed"
        checked={formData.agreed}
        onChange={handleChange}
        label="I agree to the terms and conditions"
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <SubmitButton>Register</SubmitButton>

      <small className={styles.requiredText}>*Required the field</small>
    </form>
  );
};

export default ControlledForm;

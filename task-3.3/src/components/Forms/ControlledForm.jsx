import { useState } from "react";
import styles from "../Forms/Form.module.css";
import CustomCheckbox from "../CustomCheckbox";
import SubmitButton from "./SubmitButton";
import EyeOpenIcon from "../../assets/eye-open.svg";
import EyeClosedIcon from "../../assets/eye-closed.svg";

const initialFormState = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreed: false,
};

const ControlledForm = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormData(initialFormState);
    setShowPassword(false);
    setShowConfirmPassword(false);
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
      <div className={styles.passwordWrapper}>
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className={styles.formInput}
          required
          value={formData.password}
          onChange={handleChange}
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
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Enter your password"
          className={styles.formInput}
          required
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        <img
          src={showConfirmPassword ? EyeOpenIcon : EyeClosedIcon}
          alt="Toggle visibility"
          onClick={toggleConfirmPasswordVisibility}
          className={styles.eyeIcon}
        />
      </div>

      <CustomCheckbox
        name="agreed"
        checked={formData.agreed}
        onChange={handleChange}
        label="I agree to the terms and conditions"
      />

      <SubmitButton>Register</SubmitButton>

      <small className={styles.requiredText}>*Required the field</small>
    </form>
  );
};

export default ControlledForm;

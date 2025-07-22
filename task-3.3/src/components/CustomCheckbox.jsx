import styles from "../components/Forms/Form.module.css";

const CustomCheckbox = ({ name, checked, onChange, label }) => (
  <label className={styles.checkboxWrapper}>
    <input
      type="checkbox"
      name={name}
      className={styles.checkboxInput}
      checked={checked}
      onChange={onChange}
    />
    <span className={styles.customCheckbox}></span>
    {label}
  </label>
);

export default CustomCheckbox;

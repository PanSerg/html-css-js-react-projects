import styles from "../components/Forms/Form.module.css";
import checkboxOn from "../assets/checkbox-on.svg";
import checkboxOff from "../assets/checkbox-off.svg";

const CustomCheckbox = ({ name, checked, onChange, label }) => (
  <label className={styles.checkboxWrapper}>
    <input
      id={name}
      type="checkbox"
      name={name}
      className={styles.checkboxInput}
      checked={checked}
      onChange={onChange}
    />
    <span className={styles.customCheckbox}>
      <img
        src={checked ? checkboxOn : checkboxOff}
        alt={checked ? "Checked" : "Unchecked"}
        className={styles.checkboxIcon}
      />
    </span>
    {label}
  </label>
);

export default CustomCheckbox;

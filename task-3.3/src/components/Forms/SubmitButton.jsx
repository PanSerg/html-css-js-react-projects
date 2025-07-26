import styles from "../Forms/Form.module.css";

const SubmitButton = ({ children }) => (
  <button type="submit" className={styles.stylesBtn}>
    {children}
  </button>
);

export default SubmitButton;

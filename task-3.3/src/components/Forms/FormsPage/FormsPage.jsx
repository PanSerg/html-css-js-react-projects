import UncontrolledForm from "../UncontrolledForm.jsx";
import ControlledForm from "../ControlledForm.jsx";
import styles from "./FormsPage.module.css";

const FormsPage = () => {
  return (
    <div className={styles.formsRow}>
      <section>
        <h2>Uncontrolled Form</h2>
        <UncontrolledForm />
      </section>

      <section>
        <h2>Controlled Form</h2>
        <ControlledForm />
      </section>
    </div>
  );
};

export default FormsPage;

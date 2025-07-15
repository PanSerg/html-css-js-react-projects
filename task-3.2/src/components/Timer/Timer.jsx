import useTimer from "../../../hooks/useTimer";
import styles from "./Timer.module.css";

const Timer = () => {
  const { time, isRunning, setIsRunning, reset, renderCount } = useTimer();

  return (
    <div className={styles.timerWrapper}>
      <h1 className={styles.time}>{time}</h1>
      <p className={styles.renders}>
        Number of component renders: {renderCount.current}
      </p>

      <hr className={styles.separator} />

      {!isRunning ? (
        <button
          className={`${styles.btn} ${styles.play}`}
          onClick={() => setIsRunning(true)}
        >
          &#9654; Play
        </button>
      ) : (
        <div className={styles.runningBtn}>
          <button
            className={`${styles.btn} ${styles.pause}`}
            onClick={() => setIsRunning(false)}
          >
            &#9208;Pause
          </button>
          <button className={`${styles.btn} ${styles.reset}`} onClick={reset}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
};

export default Timer;

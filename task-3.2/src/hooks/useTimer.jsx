import { useState, useEffect, useRef } from "react";

const useTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current++;
  });

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, 0);
    const secs = String(totalSeconds % 60).padStart(2, 0);
    return `${mins}:${secs}`;
  };

  const reset = () => {
    setSeconds(0);
    renderCount.current = 0;
  };

  return {
    time: formatTime(seconds),
    isRunning,
    setIsRunning,
    reset,
    renderCount,
  };
};

export default useTimer;

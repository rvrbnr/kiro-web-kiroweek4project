"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { StudySession } from "../types";

const DEFAULT_DURATION = 25 * 60; // 25 minutes in seconds

export function useStudyTimer() {
  const [sessions, setSessions] = useLocalStorage<StudySession[]>(
    "focusforge-sessions",
    []
  );
  const [timeRemaining, setTimeRemaining] = useState(DEFAULT_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            clearTimer();
            return 0;
          }
          return prev - 1;
        });
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearTimer();
    }

    return clearTimer;
  }, [isRunning, timeRemaining, clearTimer]);

  const start = () => {
    if (timeRemaining > 0) {
      setIsRunning(true);
    }
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    if (elapsedTime > 0) {
      const session: StudySession = {
        date: new Date().toISOString(),
        duration: Math.round(elapsedTime / 60),
      };
      setSessions((prev) => [...prev, session]);
    }
    setTimeRemaining(DEFAULT_DURATION);
    setElapsedTime(0);
  };

  const todayStudyMinutes = sessions
    .filter((s) => {
      const sessionDate = new Date(s.date).toDateString();
      const today = new Date().toDateString();
      return sessionDate === today;
    })
    .reduce((total, s) => total + s.duration, 0);

  const isComplete = timeRemaining === 0;

  return {
    timeRemaining,
    isRunning,
    isComplete,
    elapsedTime,
    todayStudyMinutes,
    sessions,
    start,
    pause,
    reset,
  };
}

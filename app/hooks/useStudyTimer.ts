"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { StudySession } from "../types";

const DEFAULT_DURATION = 25 * 60; // 25 minutes in seconds
const MIN_SESSION_SECONDS = 60; // Minimum elapsed time to record a session
const SESSION_MAX_AGE_DAYS = 30; // Prune sessions older than 30 days

function pruneSessions(sessions: StudySession[]): StudySession[] {
  const cutoff = Date.now() - SESSION_MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
  return sessions.filter((s) => new Date(s.date).getTime() >= cutoff);
}

export function useStudyTimer() {
  const [sessions, setSessions] = useLocalStorage<StudySession[]>(
    "focusforge-sessions",
    []
  );
  const [timeRemaining, setTimeRemaining] = useState(DEFAULT_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Prune old sessions on mount
  const hasPruned = useRef(false);
  useEffect(() => {
    if (!hasPruned.current) {
      hasPruned.current = true;
      setSessions((prev) => {
        const pruned = pruneSessions(prev);
        if (pruned.length !== prev.length) {
          return pruned;
        }
        return prev;
      });
    }
  }, [setSessions]);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning) {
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
  }, [isRunning, clearTimer]);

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
    if (elapsedTime >= MIN_SESSION_SECONDS) {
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

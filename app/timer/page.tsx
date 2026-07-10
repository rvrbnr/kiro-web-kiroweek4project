"use client";

import { useStudyTimer } from "../hooks/useStudyTimer";
import { Rocket, Play, Pause, RotateCcw, Clock, Zap } from "lucide-react";

export default function TimerPage() {
  const {
    timeRemaining,
    isRunning,
    isComplete,
    todayStudyMinutes,
    sessions,
    start,
    pause,
    reset,
  } = useStudyTimer();

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const totalPercentage = ((25 * 60 - timeRemaining) / (25 * 60)) * 100;
  const circumference = 2 * Math.PI * 45;

  const formatStudyTime = (mins: number) => {
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${hours}h ${m}m` : `${hours}h`;
  };

  const todaySessions = sessions.filter((s) => {
    const sessionDate = new Date(s.date).toDateString();
    const today = new Date().toDateString();
    return sessionDate === today;
  }).length;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Page Header */}
      <section aria-labelledby="timer-heading" className="text-center">
        <div className="flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
            <Rocket className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <h1
            id="timer-heading"
            className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
          >
            <span className="gradient-text">Launch Console</span>
          </h1>
        </div>
        <p className="mt-2 text-sm text-muted">
          Initiate focused deep work sessions. 25 minutes per mission cycle.
        </p>
      </section>

      {/* Timer Display */}
      <section
        aria-label="Focus timer"
        className="flex flex-col items-center rounded-xl border border-card-border bg-card-bg p-8 shadow-sm backdrop-blur-sm sm:p-12"
      >
        {/* Circular timer visual */}
        <div
          className={`relative flex h-56 w-56 items-center justify-center rounded-full sm:h-64 sm:w-64 ${
            isRunning ? "animate-glow-pulse" : ""
          }`}
        >
          {/* Background ring glow */}
          {isRunning && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow: "0 0 30px rgba(74, 144, 217, 0.2), 0 0 60px rgba(74, 144, 217, 0.1)",
              }}
              aria-hidden="true"
            />
          )}

          {/* SVG Progress Ring */}
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            {/* Track */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-background-secondary"
            />
            {/* Progress */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${circumference}`}
              strokeDashoffset={`${circumference * (1 - totalPercentage / 100)}`}
              className={`transition-all duration-1000 ${
                isComplete
                  ? "stroke-green-400"
                  : isRunning
                    ? "stroke-primary"
                    : "stroke-muted/50"
              }`}
              style={{
                filter: isRunning
                  ? "drop-shadow(0 0 6px rgba(74, 144, 217, 0.8))"
                  : isComplete
                    ? "drop-shadow(0 0 6px rgba(34, 197, 94, 0.8))"
                    : "none",
              }}
            />
          </svg>

          {/* Time display */}
          <div className="z-10 text-center">
            <p
              className={`text-4xl font-bold tracking-tight sm:text-5xl ${
                isComplete
                  ? "text-green-400"
                  : isRunning
                    ? "text-primary"
                    : "text-foreground"
              }`}
              aria-live="polite"
              aria-atomic="true"
            >
              {formattedTime}
            </p>
            <p className="mt-1 text-xs font-medium text-muted">
              {isComplete
                ? "Mission Complete"
                : isRunning
                  ? "Mission Active"
                  : "Ready for Launch"}
            </p>
          </div>
        </div>

        {/* Completion Message */}
        {isComplete && (
          <div className="mt-6 rounded-lg border border-green-500/30 bg-green-500/10 px-6 py-3 text-center shadow-[0_0_12px_rgba(34,197,94,0.15)]">
            <p className="text-sm font-medium text-green-300">
              Mission accomplished! Take a 5-minute orbital break.
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {!isRunning && !isComplete && (
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent-cyan px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_15px_rgba(0,212,255,0.4)] transition-all duration-200 hover:shadow-[0_0_25px_rgba(0,212,255,0.6)] hover:brightness-110"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Launch Focus Session
            </button>
          )}
          {isRunning && (
            <button
              type="button"
              onClick={pause}
              className="inline-flex items-center gap-2 rounded-lg border border-accent-gold/30 bg-accent-gold/10 px-6 py-2.5 text-sm font-medium text-accent-gold transition-all duration-200 hover:border-accent-gold/50 hover:bg-accent-gold/20"
            >
              <Pause className="h-4 w-4" aria-hidden="true" />
              Hold Mission
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-background-secondary px-6 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:border-primary/30 hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </section>

      {/* Mission Log */}
      <section
        aria-labelledby="sessions-heading"
        className="rounded-xl border border-card-border bg-card-bg p-6 shadow-sm backdrop-blur-sm"
      >
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-4 w-4 text-accent-gold" aria-hidden="true" />
          <h2
            id="sessions-heading"
            className="font-heading text-lg font-semibold text-foreground"
          >
            Mission Log
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-card-border bg-background-secondary p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-[0_0_10px_rgba(74,144,217,0.1)]">
            <div className="flex items-center gap-2">
              <Clock
                className="h-4 w-4 text-accent-cyan"
                aria-hidden="true"
              />
              <p className="text-sm text-muted">Total Study Time</p>
            </div>
            <p className="mt-1 text-xl font-bold text-foreground">
              {formatStudyTime(todayStudyMinutes)}
            </p>
          </div>
          <div className="rounded-lg border border-card-border bg-background-secondary p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-[0_0_10px_rgba(74,144,217,0.1)]">
            <div className="flex items-center gap-2">
              <Rocket
                className="h-4 w-4 text-secondary"
                aria-hidden="true"
              />
              <p className="text-sm text-muted">Sessions Completed</p>
            </div>
            <p className="mt-1 text-xl font-bold text-foreground">
              {todaySessions}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

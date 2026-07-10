"use client";

import { useStudyTimer } from "../hooks/useStudyTimer";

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

  const formatStudyTime = (mins: number) => {
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${hours}h ${m}m` : `${hours}h`;
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Page Header */}
      <section aria-labelledby="timer-heading" className="text-center">
        <h1
          id="timer-heading"
          className="text-2xl font-bold text-foreground sm:text-3xl"
        >
          Focus Timer ⏱️
        </h1>
        <p className="mt-1 text-muted">
          Stay focused with the Pomodoro technique. 25 minutes of deep work.
        </p>
      </section>

      {/* Timer Display */}
      <section
        aria-label="Timer"
        className="flex flex-col items-center rounded-xl border border-card-border bg-card-bg p-8 shadow-sm sm:p-12"
      >
        {/* Circular timer visual */}
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full sm:h-64 sm:w-64">
          {/* Background circle */}
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-card-border"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - totalPercentage / 100)}`}
              className={`transition-all duration-1000 ${
                isComplete
                  ? "stroke-green-500"
                  : isRunning
                    ? "stroke-primary"
                    : "stroke-muted"
              }`}
            />
          </svg>

          {/* Time display */}
          <div className="z-10 text-center">
            <p
              className={`text-4xl font-bold tracking-tight sm:text-5xl ${
                isComplete
                  ? "text-green-600"
                  : isRunning
                    ? "text-primary"
                    : "text-foreground"
              }`}
              aria-live="polite"
              aria-atomic="true"
            >
              {formattedTime}
            </p>
            <p className="mt-1 text-xs text-muted">
              {isComplete
                ? "Done!"
                : isRunning
                  ? "Focus time..."
                  : "Ready"}
            </p>
          </div>
        </div>

        {/* Completion Message */}
        {isComplete && (
          <div className="mt-6 rounded-lg bg-green-50 px-6 py-3 text-center dark:bg-green-900/30">
            <p className="text-sm font-medium text-green-700 dark:text-green-300">
              Great job! Take a 5-minute break.
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {!isRunning && !isComplete && (
            <button
              type="button"
              onClick={start}
              className="rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
            >
              Start
            </button>
          )}
          {isRunning && (
            <button
              type="button"
              onClick={pause}
              className="rounded-lg border border-card-border bg-card-bg px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-card-border"
            >
              Pause
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-card-border bg-card-bg px-6 py-2.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Reset
          </button>
        </div>
      </section>

      {/* Study Session Stats */}
      <section
        aria-labelledby="sessions-heading"
        className="rounded-xl border border-card-border bg-card-bg p-6 shadow-sm"
      >
        <h2
          id="sessions-heading"
          className="mb-3 text-lg font-semibold text-foreground"
        >
          Today&apos;s Sessions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 p-4">
            <p className="text-sm text-muted">Total Study Time</p>
            <p className="text-xl font-bold text-foreground">
              {formatStudyTime(todayStudyMinutes)}
            </p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-gradient-start/10 to-gradient-end/10 p-4">
            <p className="text-sm text-muted">Sessions Completed</p>
            <p className="text-xl font-bold text-foreground">
              {sessions.filter((s) => {
                const sessionDate = new Date(s.date).toDateString();
                const today = new Date().toDateString();
                return sessionDate === today;
              }).length}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

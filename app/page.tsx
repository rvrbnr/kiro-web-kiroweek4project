"use client";

import { useReviewers } from "./hooks/useReviewers";
import { useStudyTasks } from "./hooks/useStudyTasks";
import { useStudyTimer } from "./hooks/useStudyTimer";
import StatsCard from "./components/StatsCard";
import ProgressBar from "./components/ProgressBar";
import {
  Telescope,
  BookOpen,
  Clock,
  Target,
  Rocket,
  Star,
  Activity,
} from "lucide-react";

export default function Dashboard() {
  const { reviewers, completedCount: completedReviewers } = useReviewers();
  const { tasks, completedCount: completedTasks } = useStudyTasks();
  const { todayStudyMinutes } = useStudyTimer();

  const totalReviewers = reviewers.length;
  const totalTasks = tasks.length;

  const overallProgress =
    totalReviewers + totalTasks > 0
      ? ((completedReviewers + completedTasks) /
          (totalReviewers + totalTasks)) *
        100
      : 0;

  const formatStudyTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  // Determine recent activity summary
  const recentReviewers = reviewers
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Today's Mission - Welcome Section */}
      <section aria-labelledby="mission-heading">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
            <Rocket className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
          </div>
          <div>
            <h1
              id="mission-heading"
              className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
            >
              <span className="gradient-text">Today&apos;s Mission</span>
            </h1>
            <p className="mt-0.5 text-sm text-muted">
              Mission Control is online. Chart your course through the knowledge
              cosmos.
            </p>
          </div>
        </div>
      </section>

      {/* Active Subjects - Stats Cards */}
      <section aria-labelledby="galaxy-heading">
        <div className="mb-4 flex items-center gap-2">
          <Star className="h-4 w-4 text-accent-gold" aria-hidden="true" />
          <h2
            id="galaxy-heading"
            className="font-heading text-lg font-semibold text-foreground"
          >
            Learning Galaxy
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            icon={<Telescope className="h-6 w-6" />}
            label="Total Missions"
            value={totalReviewers}
          />
          <StatsCard
            icon={<Target className="h-6 w-6" />}
            label="Tasks Completed"
            value={`${completedTasks}/${totalTasks}`}
          />
          <StatsCard
            icon={<Clock className="h-6 w-6" />}
            label="Focus Session"
            value={formatStudyTime(todayStudyMinutes)}
          />
          <StatsCard
            icon={<BookOpen className="h-6 w-6" />}
            label="Missions Complete"
            value={`${completedReviewers}/${totalReviewers}`}
          />
        </div>
      </section>

      {/* Knowledge Progress - Constellation Progress */}
      <section
        aria-labelledby="progress-heading"
        className="rounded-xl border border-card-border bg-card-bg p-6 backdrop-blur-sm card-hover"
      >
        <div className="mb-4 flex items-center gap-2">
          <Activity className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
          <h2
            id="progress-heading"
            className="font-heading text-lg font-semibold text-foreground"
          >
            Constellation Progress
          </h2>
        </div>
        <ProgressBar percentage={overallProgress} label="Knowledge Progress" />
        <p className="mt-3 text-sm text-muted">
          {overallProgress === 0
            ? "Launch your first mission to begin illuminating the constellation!"
            : overallProgress >= 100
              ? "All stars illuminated! Your constellation is complete."
              : `${Math.round(overallProgress)}% of stars illuminated. Keep exploring!`}
        </p>
      </section>

      {/* Mission Log - Recent Activity */}
      <section aria-labelledby="mission-log-heading">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-secondary" aria-hidden="true" />
          <h2
            id="mission-log-heading"
            className="font-heading text-lg font-semibold text-foreground"
          >
            Mission Log
          </h2>
        </div>
        <div className="rounded-xl border border-card-border bg-card-bg p-6 backdrop-blur-sm">
          {recentReviewers.length === 0 ? (
            <p className="text-center text-sm text-muted">
              No missions logged yet. Add your first reviewer to begin exploring!
            </p>
          ) : (
            <ul className="space-y-3">
              {recentReviewers.map((reviewer) => (
                <li
                  key={reviewer.id}
                  className="flex items-center gap-3 rounded-lg border border-card-border/50 bg-background-secondary/50 p-3 transition-colors hover:border-primary/30"
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      reviewer.status === "completed"
                        ? "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.6)]"
                        : reviewer.status === "in-progress"
                          ? "bg-accent-cyan shadow-[0_0_6px_rgba(0,212,255,0.6)]"
                          : "bg-muted/50"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {reviewer.subject}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {reviewer.topic}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                      reviewer.difficulty === "easy"
                        ? "bg-green-500/10 text-green-400"
                        : reviewer.difficulty === "medium"
                          ? "bg-accent-gold/10 text-accent-gold"
                          : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {reviewer.difficulty}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

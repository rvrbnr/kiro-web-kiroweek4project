"use client";

import { useReviewers } from "./hooks/useReviewers";
import { useStudyTasks } from "./hooks/useStudyTasks";
import { useStudyTimer } from "./hooks/useStudyTimer";
import StatsCard from "./components/StatsCard";
import ProgressBar from "./components/ProgressBar";
import { BookOpen, CheckCircle, Clock, Target } from "lucide-react";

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

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Welcome Section */}
      <section aria-labelledby="welcome-heading">
        <h1
          id="welcome-heading"
          className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
        >
          Welcome back, Explorer
        </h1>
        <p className="mt-1 text-muted">
          Here is your study overview for today. Keep charting new constellations!
        </p>
      </section>

      {/* Stats Cards */}
      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          Study Statistics
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            icon={<BookOpen className="h-6 w-6" />}
            label="Total Reviewers"
            value={totalReviewers}
          />
          <StatsCard
            icon={<CheckCircle className="h-6 w-6" />}
            label="Tasks Completed"
            value={`${completedTasks}/${totalTasks}`}
          />
          <StatsCard
            icon={<Clock className="h-6 w-6" />}
            label="Study Time Today"
            value={formatStudyTime(todayStudyMinutes)}
          />
          <StatsCard
            icon={<Target className="h-6 w-6" />}
            label="Reviewers Done"
            value={`${completedReviewers}/${totalReviewers}`}
          />
        </div>
      </section>

      {/* Progress Section */}
      <section
        aria-labelledby="progress-heading"
        className="rounded-xl border border-card-border bg-card-bg p-6 backdrop-blur-sm card-hover"
      >
        <h2
          id="progress-heading"
          className="font-heading mb-4 text-lg font-semibold text-foreground"
        >
          Today&apos;s Progress
        </h2>
        <ProgressBar percentage={overallProgress} label="Overall Completion" />
        <p className="mt-3 text-sm text-muted">
          {overallProgress === 0
            ? "Start adding reviewers and tasks to track your progress!"
            : overallProgress >= 100
              ? "Amazing! You have completed all your tasks for today!"
              : "Keep going, you are doing great!"}
        </p>
      </section>
    </div>
  );
}

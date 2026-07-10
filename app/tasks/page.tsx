"use client";

import { useState } from "react";
import { useStudyTasks } from "../hooks/useStudyTasks";
import { Target, CheckCircle, Plus, Trash2 } from "lucide-react";

export default function TasksPage() {
  const { tasks, completedCount, addTask, toggleTask, deleteTask } =
    useStudyTasks();
  const [newTaskText, setNewTaskText] = useState("");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const text = newTaskText.trim();
    if (!text) return;
    addTask(text);
    setNewTaskText("");
  };

  const totalTasks = tasks.length;
  const progressPercent =
    totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Page Header */}
      <section aria-labelledby="tasks-heading">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent-cyan/20">
            <Target className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h1
              id="tasks-heading"
              className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
            >
              <span className="gradient-text">Mission Objectives</span>
            </h1>
            <p className="mt-0.5 text-sm text-muted">
              Define and conquer your daily goals.
            </p>
          </div>
        </div>
      </section>

      {/* Add Task Form */}
      <section aria-label="Add a new mission objective">
        <form
          onSubmit={handleAddTask}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="new-task" className="sr-only">
            New objective text
          </label>
          <input
            id="new-task"
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Enter a new objective..."
            aria-label="New task text"
            className="flex-1 rounded-lg border border-card-border bg-background-secondary px-4 py-2.5 text-foreground placeholder:text-muted/60 transition-all duration-200 focus:border-accent-cyan/50 focus:shadow-[0_0_12px_rgba(0,212,255,0.15)] focus:ring-1 focus:ring-accent-cyan/30 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent-cyan px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_12px_rgba(0,212,255,0.3)] transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] hover:brightness-110"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Objective
          </button>
        </form>
      </section>

      {/* Mission Progress */}
      <section
        aria-label="Mission progress"
        className="rounded-xl border border-card-border bg-card-bg p-5 shadow-sm backdrop-blur-sm"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle
              className="h-4 w-4 text-accent-cyan"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-foreground">
              Mission Progress
            </p>
          </div>
          <span className="text-sm font-semibold text-accent-cyan">
            {completedCount} / {totalTasks} complete ({progressPercent}%)
          </span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-background-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent-cyan transition-all duration-500"
            style={{
              width: `${progressPercent}%`,
              boxShadow:
                progressPercent > 0
                  ? "0 0 8px rgba(0, 212, 255, 0.5)"
                  : "none",
            }}
          />
        </div>
      </section>

      {/* Tasks List */}
      <section aria-label="Mission objectives list">
        {tasks.length === 0 ? (
          <div className="rounded-xl border border-card-border bg-card-bg p-12 text-center backdrop-blur-sm">
            <Target
              className="mx-auto mb-3 h-10 w-10 text-muted/40"
              aria-hidden="true"
            />
            <p className="text-lg font-medium text-foreground/70">
              No mission objectives set.
            </p>
            <p className="mt-1 text-sm text-muted">
              Define your goals for today!
            </p>
          </div>
        ) : (
          <ul className="space-y-2" role="list">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`group flex items-center gap-3 rounded-xl border bg-card-bg p-4 backdrop-blur-sm transition-all duration-300 ${
                  task.completed
                    ? "border-green-500/30 shadow-[0_0_8px_rgba(34,197,94,0.1)]"
                    : "border-card-border hover:border-primary/30 hover:shadow-[0_0_12px_rgba(74,144,217,0.15)]"
                }`}
                style={{
                  borderLeftWidth: "3px",
                  borderLeftColor: task.completed
                    ? "rgba(34, 197, 94, 0.6)"
                    : "rgba(136, 146, 176, 0.3)",
                }}
              >
                <label className="relative flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="peer sr-only"
                    aria-label={`Mark "${task.text}" as ${task.completed ? "incomplete" : "complete"}`}
                  />
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      task.completed
                        ? "border-green-500 bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                        : "border-muted/50 bg-background-secondary hover:border-primary"
                    }`}
                    aria-hidden="true"
                  >
                    {task.completed && (
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    )}
                  </span>
                </label>
                <span
                  className={`flex-1 text-sm transition-all duration-300 ${
                    task.completed
                      ? "text-muted line-through opacity-60"
                      : "text-foreground"
                  }`}
                >
                  {task.text}
                </span>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className="shrink-0 rounded-lg p-1.5 text-muted/50 opacity-0 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400 group-hover:opacity-100"
                  aria-label={`Delete task: ${task.text}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

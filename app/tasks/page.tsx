"use client";

import { useState } from "react";
import { useStudyTasks } from "../hooks/useStudyTasks";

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

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Page Header */}
      <section aria-labelledby="tasks-heading">
        <h1
          id="tasks-heading"
          className="text-2xl font-bold text-foreground sm:text-3xl"
        >
          Daily Study Checklist ✅
        </h1>
        <p className="mt-1 text-muted">
          Add and manage your study tasks for today.
        </p>
      </section>

      {/* Add Task Form */}
      <section aria-label="Add a new task">
        <form
          onSubmit={handleAddTask}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Enter a new task..."
            aria-label="New task text"
            className="flex-1 rounded-lg border border-card-border bg-card-bg px-4 py-2.5 text-foreground placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <span aria-hidden="true">+</span>
            Add Task
          </button>
        </form>
      </section>

      {/* Summary */}
      <section
        aria-label="Tasks summary"
        className="rounded-xl border border-card-border bg-card-bg p-4 shadow-sm"
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">
            Progress: {completedCount} / {totalTasks} completed
          </p>
          <span className="text-sm font-semibold text-primary">
            {totalTasks > 0
              ? `${Math.round((completedCount / totalTasks) * 100)}%`
              : "0%"}
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-card-border">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gradient-start to-gradient-end transition-all duration-300"
            style={{
              width: totalTasks > 0 ? `${(completedCount / totalTasks) * 100}%` : "0%",
            }}
          />
        </div>
      </section>

      {/* Tasks List */}
      <section aria-label="Tasks list">
        {tasks.length === 0 ? (
          <div className="rounded-xl border border-card-border bg-card-bg p-10 text-center">
            <p className="text-lg text-muted">
              No tasks yet. Add a task to get started!
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 rounded-xl border border-card-border bg-card-bg p-4 shadow-sm transition-shadow hover:shadow-md"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="h-5 w-5 shrink-0 rounded border-card-border accent-primary"
                  aria-label={`Mark "${task.text}" as ${task.completed ? "incomplete" : "complete"}`}
                />
                <span
                  className={`flex-1 text-sm ${
                    task.completed
                      ? "text-muted line-through"
                      : "text-foreground"
                  }`}
                >
                  {task.text}
                </span>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  className="shrink-0 rounded-lg p-1.5 text-muted transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                  aria-label={`Delete task: ${task.text}`}
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Reviewer } from "../types";

interface ReviewerFormProps {
  onSubmit: (data: Omit<Reviewer, "id" | "createdAt">) => void;
  onCancel: () => void;
  initialData?: Reviewer;
}

export default function ReviewerForm({
  onSubmit,
  onCancel,
  initialData,
}: ReviewerFormProps) {
  const [subject, setSubject] = useState(initialData?.subject ?? "");
  const [topic, setTopic] = useState(initialData?.topic ?? "");
  const [difficulty, setDifficulty] = useState<Reviewer["difficulty"]>(
    initialData?.difficulty ?? "medium"
  );
  const [estimatedTime, setEstimatedTime] = useState(
    initialData?.estimatedTime?.toString() ?? ""
  );
  const [status, setStatus] = useState<Reviewer["status"]>(
    initialData?.status ?? "not-started"
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!subject.trim()) newErrors.subject = "Subject is required";
    if (!topic.trim()) newErrors.topic = "Topic is required";
    if (!estimatedTime || Number(estimatedTime) <= 0)
      newErrors.estimatedTime = "Estimated time must be greater than 0";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      subject: subject.trim(),
      topic: topic.trim(),
      difficulty,
      estimatedTime: Number(estimatedTime),
      status,
    });
  };

  const inputClasses =
    "w-full rounded-lg border border-card-border bg-background-secondary px-4 py-2.5 text-foreground placeholder:text-muted/60 transition-all duration-200 focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/30 focus:shadow-[0_0_12px_rgba(0,212,255,0.15)] focus:outline-none";

  const labelClasses = "mb-1.5 block text-sm font-medium text-foreground/90";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="reviewer-subject" className={labelClasses}>
          Subject
        </label>
        <input
          id="reviewer-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Mathematics"
          className={inputClasses}
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-red-400 [text-shadow:0_0_8px_rgba(239,68,68,0.3)]">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="reviewer-topic" className={labelClasses}>
          Topic
        </label>
        <input
          id="reviewer-topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Calculus - Integration"
          className={inputClasses}
        />
        {errors.topic && (
          <p className="mt-1.5 text-xs text-red-400 [text-shadow:0_0_8px_rgba(239,68,68,0.3)]">
            {errors.topic}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reviewer-difficulty" className={labelClasses}>
            Difficulty
          </label>
          <select
            id="reviewer-difficulty"
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value as Reviewer["difficulty"])
            }
            className={inputClasses}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div>
          <label htmlFor="reviewer-time" className={labelClasses}>
            Estimated Time (min)
          </label>
          <input
            id="reviewer-time"
            type="number"
            min="1"
            value={estimatedTime}
            onChange={(e) => setEstimatedTime(e.target.value)}
            placeholder="30"
            className={inputClasses}
          />
          {errors.estimatedTime && (
            <p className="mt-1.5 text-xs text-red-400 [text-shadow:0_0_8px_rgba(239,68,68,0.3)]">
              {errors.estimatedTime}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="reviewer-status" className={labelClasses}>
          Status
        </label>
        <select
          id="reviewer-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as Reviewer["status"])}
          className={inputClasses}
        >
          <option value="not-started">Not Started</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="flex items-center gap-3 pt-3">
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-primary to-accent-cyan px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_12px_rgba(0,212,255,0.3)] transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] hover:brightness-110"
        >
          {initialData ? "Update Mission" : "Launch Mission"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-card-border px-6 py-2.5 text-sm font-medium text-muted transition-colors hover:border-muted/50 hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

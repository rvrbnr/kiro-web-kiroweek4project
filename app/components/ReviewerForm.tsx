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

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="reviewer-subject"
          className="mb-1 block text-sm font-medium text-foreground"
        >
          Subject
        </label>
        <input
          id="reviewer-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Mathematics"
          className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="reviewer-topic"
          className="mb-1 block text-sm font-medium text-foreground"
        >
          Topic
        </label>
        <input
          id="reviewer-topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Calculus - Integration"
          className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
        {errors.topic && (
          <p className="mt-1 text-xs text-red-500">{errors.topic}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reviewer-difficulty"
            className="mb-1 block text-sm font-medium text-foreground"
          >
            Difficulty
          </label>
          <select
            id="reviewer-difficulty"
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value as Reviewer["difficulty"])
            }
            className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2 text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="reviewer-time"
            className="mb-1 block text-sm font-medium text-foreground"
          >
            Estimated Time (min)
          </label>
          <input
            id="reviewer-time"
            type="number"
            min="1"
            value={estimatedTime}
            onChange={(e) => setEstimatedTime(e.target.value)}
            placeholder="30"
            className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          {errors.estimatedTime && (
            <p className="mt-1 text-xs text-red-500">{errors.estimatedTime}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="reviewer-status"
          className="mb-1 block text-sm font-medium text-foreground"
        >
          Status
        </label>
        <select
          id="reviewer-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as Reviewer["status"])}
          className="w-full rounded-lg border border-card-border bg-card-bg px-4 py-2 text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        >
          <option value="not-started">Not Started</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-5 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
        >
          {initialData ? "Update Reviewer" : "Add Reviewer"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-card-border px-5 py-2 text-sm font-medium text-muted transition-colors hover:bg-card-bg hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

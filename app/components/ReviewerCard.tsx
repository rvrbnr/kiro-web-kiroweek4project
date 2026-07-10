import { Reviewer } from "../types";

interface ReviewerCardProps {
  reviewer: Reviewer;
  onEdit: (reviewer: Reviewer) => void;
  onDelete: (id: string) => void;
}

const difficultyColors: Record<Reviewer["difficulty"], string> = {
  easy: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
  hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
};

const statusLabels: Record<Reviewer["status"], string> = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  completed: "Completed",
};

const statusColors: Record<Reviewer["status"], string> = {
  "not-started": "bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-300",
  "in-progress": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
};

export default function ReviewerCard({
  reviewer,
  onEdit,
  onDelete,
}: ReviewerCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-card-border bg-card-bg p-5 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${difficultyColors[reviewer.difficulty]}`}
          >
            {reviewer.difficulty}
          </span>
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[reviewer.status]}`}
          >
            {statusLabels[reviewer.status]}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-foreground">
          {reviewer.subject}
        </h3>
        <p className="mt-1 text-sm text-muted">{reviewer.topic}</p>
        <p className="mt-2 text-xs text-muted">
          Estimated: {reviewer.estimatedTime} min
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-card-border pt-3">
        <button
          type="button"
          onClick={() => onEdit(reviewer)}
          className="rounded-lg px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
          aria-label={`Edit ${reviewer.subject} - ${reviewer.topic}`}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(reviewer.id)}
          className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
          aria-label={`Delete ${reviewer.subject} - ${reviewer.topic}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

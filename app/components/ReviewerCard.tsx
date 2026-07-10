import { Reviewer } from "../types";
import { Edit3, Trash2, Clock, BookOpen } from "lucide-react";

interface ReviewerCardProps {
  reviewer: Reviewer;
  onEdit: (reviewer: Reviewer) => void;
  onDelete: (id: string) => void;
}

const difficultyGlow: Record<Reviewer["difficulty"], string> = {
  easy: "border-green-500/30 hover:border-green-400/60 hover:shadow-[0_0_20px_rgba(74,222,128,0.2)]",
  medium:
    "border-amber-500/30 hover:border-amber-400/60 hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]",
  hard: "border-red-500/30 hover:border-red-400/60 hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]",
};

const difficultyBadge: Record<Reviewer["difficulty"], string> = {
  easy: "bg-green-500/10 text-green-400 shadow-[0_0_8px_rgba(74,222,128,0.2)]",
  medium:
    "bg-amber-500/10 text-amber-400 shadow-[0_0_8px_rgba(255,215,0,0.2)]",
  hard: "bg-red-500/10 text-red-400 shadow-[0_0_8px_rgba(239,68,68,0.2)]",
};

const statusLabels: Record<Reviewer["status"], string> = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  completed: "Completed",
};

const statusIndicator: Record<Reviewer["status"], string> = {
  "not-started": "bg-muted/50",
  "in-progress": "bg-accent-cyan shadow-[0_0_6px_rgba(0,212,255,0.6)]",
  completed: "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.6)]",
};

export default function ReviewerCard({
  reviewer,
  onEdit,
  onDelete,
}: ReviewerCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-xl border bg-card-bg p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${difficultyGlow[reviewer.difficulty]}`}
    >
      <div>
        {/* Subject title */}
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {reviewer.subject}
          </h3>
          <div className="flex shrink-0 gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <button
              type="button"
              onClick={() => onEdit(reviewer)}
              className="rounded-lg p-1.5 text-muted transition-colors hover:bg-primary/10 hover:text-primary"
              aria-label={`Edit ${reviewer.subject} - ${reviewer.topic}`}
              title="Edit"
            >
              <Edit3 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(reviewer.id)}
              className="rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
              aria-label={`Delete ${reviewer.subject} - ${reviewer.topic}`}
              title="Delete"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Topic */}
        <div className="mb-3 flex items-center gap-1.5">
          <BookOpen
            className="h-3.5 w-3.5 shrink-0 text-muted"
            aria-hidden="true"
          />
          <p className="text-sm text-muted">{reviewer.topic}</p>
        </div>

        {/* Difficulty badge */}
        <div className="mb-3">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${difficultyBadge[reviewer.difficulty]}`}
          >
            {reviewer.difficulty}
          </span>
        </div>

        {/* Estimated time */}
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{reviewer.estimatedTime} min estimated</span>
        </div>
      </div>

      {/* Status */}
      <div className="mt-4 flex items-center gap-2 border-t border-card-border/50 pt-3">
        <div
          className={`h-2 w-2 rounded-full ${statusIndicator[reviewer.status]}`}
          aria-hidden="true"
        />
        <span className="text-xs font-medium text-muted">
          {statusLabels[reviewer.status]}
        </span>
      </div>
    </article>
  );
}

"use client";

import { useState } from "react";
import { useReviewers } from "../hooks/useReviewers";
import { Reviewer } from "../types";
import ReviewerCard from "../components/ReviewerCard";
import ReviewerForm from "../components/ReviewerForm";

export default function ReviewersPage() {
  const {
    filteredReviewers,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    addReviewer,
    editReviewer,
    deleteReviewer,
  } = useReviewers();

  const [showForm, setShowForm] = useState(false);
  const [editingReviewer, setEditingReviewer] = useState<Reviewer | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleAdd = (data: Omit<Reviewer, "id" | "createdAt">) => {
    addReviewer(data);
    setShowForm(false);
  };

  const handleEdit = (data: Omit<Reviewer, "id" | "createdAt">) => {
    if (editingReviewer) {
      editReviewer(editingReviewer.id, data);
      setEditingReviewer(null);
    }
  };

  const handleDeleteConfirm = (id: string) => {
    deleteReviewer(id);
    setDeleteConfirmId(null);
  };

  const statusOptions: { value: Reviewer["status"] | "all"; label: string }[] = [
    { value: "all", label: "All" },
    { value: "not-started", label: "Not Started" },
    { value: "in-progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-6">
      {/* Page Header */}
      <section aria-labelledby="reviewers-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1
              id="reviewers-heading"
              className="text-2xl font-bold text-foreground sm:text-3xl"
            >
              Reviewer Manager 📚
            </h1>
            <p className="mt-1 text-muted">
              Organize and track your study reviewers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingReviewer(null);
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <span aria-hidden="true">+</span>
            Add Reviewer
          </button>
        </div>
      </section>

      {/* Form Modal */}
      {(showForm || editingReviewer) && (
        <section
          aria-labelledby="form-heading"
          className="rounded-xl border border-card-border bg-card-bg p-6 shadow-sm"
        >
          <h2
            id="form-heading"
            className="mb-4 text-lg font-semibold text-foreground"
          >
            {editingReviewer ? "Edit Reviewer" : "Add New Reviewer"}
          </h2>
          <ReviewerForm
            key={editingReviewer?.id ?? "new"}
            onSubmit={editingReviewer ? handleEdit : handleAdd}
            onCancel={() => {
              setShowForm(false);
              setEditingReviewer(null);
            }}
            initialData={editingReviewer ?? undefined}
          />
        </section>
      )}

      {/* Search and Filter */}
      <section aria-label="Search and filter reviewers">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by subject or topic..."
              aria-label="Search reviewers"
              className="w-full rounded-lg border border-card-border bg-card-bg py-2 pr-4 pl-10 text-foreground placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <svg
              className="absolute top-2.5 left-3 h-5 w-5 text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <div className="flex flex-wrap gap-2">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setStatusFilter(option.value)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  statusFilter === option.value
                    ? "bg-gradient-to-r from-gradient-start to-gradient-end text-white"
                    : "border border-card-border bg-card-bg text-muted hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviewer Cards Grid */}
      <section aria-label="Reviewers list">
        {filteredReviewers.length === 0 ? (
          <div className="rounded-xl border border-card-border bg-card-bg p-10 text-center">
            <p className="text-lg text-muted">
              {searchQuery || statusFilter !== "all"
                ? "No reviewers match your search criteria."
                : "No reviewers yet. Add your first reviewer to get started!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredReviewers.map((reviewer) => (
              <div key={reviewer.id} className="relative">
                <ReviewerCard
                  reviewer={reviewer}
                  onEdit={(r) => {
                    setShowForm(false);
                    setEditingReviewer(r);
                  }}
                  onDelete={(id) => setDeleteConfirmId(id)}
                />
                {/* Delete Confirmation */}
                {deleteConfirmId === reviewer.id && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60">
                    <div className="rounded-lg bg-card-bg p-4 text-center shadow-lg">
                      <p className="mb-3 text-sm font-medium text-foreground">
                        Delete this reviewer?
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteConfirm(reviewer.id)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="rounded-lg border border-card-border px-3 py-1.5 text-xs font-medium text-muted hover:text-foreground"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

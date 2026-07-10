"use client";

import { useState } from "react";
import { useReviewers } from "../hooks/useReviewers";
import { Reviewer } from "../types";
import ReviewerCard from "../components/ReviewerCard";
import ReviewerForm from "../components/ReviewerForm";
import { Library, Search, Plus, Rocket } from "lucide-react";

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

  const statusOptions: { value: Reviewer["status"] | "all"; label: string }[] =
    [
      { value: "all", label: "All Missions" },
      { value: "not-started", label: "Queued" },
      { value: "in-progress", label: "Active" },
      { value: "completed", label: "Complete" },
    ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Header */}
      <section aria-labelledby="reviewers-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-secondary/20 to-primary/20">
              <Library
                className="h-5 w-5 text-secondary"
                aria-hidden="true"
              />
            </div>
            <div>
              <h1
                id="reviewers-heading"
                className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
              >
                <span className="gradient-text">Mission Library</span>
              </h1>
              <p className="mt-0.5 text-sm text-muted">
                Organize and launch your study missions.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingReviewer(null);
              setShowForm(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent-cyan px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_12px_rgba(0,212,255,0.3)] transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] hover:brightness-110"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Mission
          </button>
        </div>
      </section>

      {/* Form Modal */}
      {(showForm || editingReviewer) && (
        <section
          aria-labelledby="form-heading"
          className="rounded-xl border border-card-border bg-card-bg p-6 backdrop-blur-sm"
        >
          <h2
            id="form-heading"
            className="font-heading mb-4 text-lg font-semibold text-foreground"
          >
            {editingReviewer ? "Edit Mission" : "Launch New Mission"}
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
      <section aria-label="Search and filter missions">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search missions..."
              aria-label="Search missions"
              className="w-full rounded-lg border border-card-border bg-background-secondary py-2.5 pr-4 pl-10 text-foreground placeholder:text-muted/60 transition-all duration-200 focus:border-accent-cyan/50 focus:shadow-[0_0_12px_rgba(0,212,255,0.15)] focus:ring-1 focus:ring-accent-cyan/30 focus:outline-none"
            />
            <Search
              className="absolute top-3 left-3 h-4.5 w-4.5 text-muted"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setStatusFilter(option.value)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                  statusFilter === option.value
                    ? "bg-gradient-to-r from-primary to-accent-cyan text-white shadow-[0_0_10px_rgba(0,212,255,0.3)]"
                    : "border border-card-border bg-background-secondary text-muted hover:border-primary/30 hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviewer Cards Grid */}
      <section aria-label="Missions list">
        {filteredReviewers.length === 0 ? (
          <div className="rounded-xl border border-card-border bg-card-bg p-12 text-center backdrop-blur-sm">
            <Rocket
              className="mx-auto mb-3 h-10 w-10 text-muted/40"
              aria-hidden="true"
            />
            <p className="text-lg font-medium text-foreground/70">
              {searchQuery || statusFilter !== "all"
                ? "No missions match your search criteria."
                : "No missions discovered yet."}
            </p>
            <p className="mt-1 text-sm text-muted">
              {searchQuery || statusFilter !== "all"
                ? "Try adjusting your filters to explore more."
                : "Begin your exploration by launching a new mission!"}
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
                {/* Delete Confirmation Overlay */}
                {deleteConfirmId === reviewer.id && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/80 backdrop-blur-sm">
                    <div className="rounded-lg border border-red-500/30 bg-card-bg p-5 text-center shadow-[0_0_20px_rgba(239,68,68,0.15)]">
                      <p className="mb-4 text-sm font-medium text-foreground">
                        Abort this mission?
                      </p>
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteConfirm(reviewer.id)}
                          className="rounded-lg bg-red-500/90 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-500"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="rounded-lg border border-card-border px-4 py-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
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
    </div>
  );
}

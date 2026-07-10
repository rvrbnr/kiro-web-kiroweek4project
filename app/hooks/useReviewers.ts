"use client";

import { useState, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { Reviewer } from "../types";

export function useReviewers() {
  const [reviewers, setReviewers] = useLocalStorage<Reviewer[]>(
    "focusforge-reviewers",
    []
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    Reviewer["status"] | "all"
  >("all");

  const addReviewer = (
    reviewer: Omit<Reviewer, "id" | "createdAt">
  ) => {
    const newReviewer: Reviewer = {
      ...reviewer,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setReviewers((prev) => [...prev, newReviewer]);
  };

  const editReviewer = (id: string, updates: Partial<Omit<Reviewer, "id" | "createdAt">>) => {
    setReviewers((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  };

  const deleteReviewer = (id: string) => {
    setReviewers((prev) => prev.filter((r) => r.id !== id));
  };

  const filteredReviewers = useMemo(() => {
    return reviewers.filter((reviewer) => {
      const matchesSearch =
        searchQuery === "" ||
        reviewer.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reviewer.topic.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || reviewer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reviewers, searchQuery, statusFilter]);

  const completedCount = useMemo(
    () => reviewers.filter((r) => r.status === "completed").length,
    [reviewers]
  );

  return {
    reviewers,
    filteredReviewers,
    completedCount,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    addReviewer,
    editReviewer,
    deleteReviewer,
  };
}

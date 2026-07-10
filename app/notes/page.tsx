"use client";

import { useState } from "react";
import { useQuickNotes } from "../hooks/useQuickNotes";
import { BookOpen, Plus, Edit3, Trash2, FileText } from "lucide-react";

export default function NotesPage() {
  const { notes, addNote, editNote, deleteNote } = useQuickNotes();
  const [newNoteContent, setNewNoteContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const content = newNoteContent.trim();
    if (!content) return;
    addNote(content);
    setNewNoteContent("");
  };

  const handleStartEdit = (id: string, content: string) => {
    setEditingId(id);
    setEditContent(content);
  };

  const handleSaveEdit = (id: string) => {
    const content = editContent.trim();
    if (!content) return;
    editNote(id, content);
    setEditingId(null);
    setEditContent("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditContent("");
  };

  const handleDeleteConfirm = (id: string) => {
    deleteNote(id);
    setDeleteConfirmId(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Page Header */}
      <section aria-labelledby="notes-heading">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-secondary/20 to-accent-cyan/20">
            <BookOpen
              className="h-5 w-5 text-secondary"
              aria-hidden="true"
            />
          </div>
          <div>
            <h1
              id="notes-heading"
              className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
            >
              <span className="gradient-text">Research Logs</span>
            </h1>
            <p className="mt-0.5 text-sm text-muted">
              Document your discoveries and insights.
            </p>
          </div>
        </div>
      </section>

      {/* Add Note Form */}
      <section
        aria-label="Create a new research log"
        className="rounded-xl border border-card-border bg-card-bg p-5 shadow-sm backdrop-blur-sm"
      >
        <form onSubmit={handleAddNote} className="space-y-3">
          <label htmlFor="new-note" className="sr-only">
            New log entry content
          </label>
          <textarea
            id="new-note"
            value={newNoteContent}
            onChange={(e) => setNewNoteContent(e.target.value)}
            placeholder="Record a new research log..."
            rows={3}
            className="w-full resize-none rounded-lg border border-card-border bg-background-secondary px-4 py-3 text-foreground placeholder:text-muted/60 transition-all duration-200 focus:border-accent-cyan/50 focus:shadow-[0_0_12px_rgba(0,212,255,0.15)] focus:ring-1 focus:ring-accent-cyan/30 focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent-cyan px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_12px_rgba(0,212,255,0.3)] transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] hover:brightness-110"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Log Entry
            </button>
          </div>
        </form>
      </section>

      {/* Notes Grid */}
      <section aria-label="Research logs list">
        {notes.length === 0 ? (
          <div className="rounded-xl border border-card-border bg-card-bg p-12 text-center backdrop-blur-sm">
            <FileText
              className="mx-auto mb-3 h-10 w-10 text-muted/40"
              aria-hidden="true"
            />
            <p className="text-lg font-medium text-foreground/70">
              No research logs recorded.
            </p>
            <p className="mt-1 text-sm text-muted">
              Begin documenting your discoveries!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <article
                key={note.id}
                className="card-hover relative flex flex-col justify-between rounded-xl border border-card-border bg-card-bg p-5 shadow-sm backdrop-blur-sm"
              >
                {editingId === note.id ? (
                  <div className="space-y-3">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={4}
                      className="w-full resize-none rounded-lg border border-card-border bg-background-secondary px-3 py-2 text-sm text-foreground transition-all duration-200 focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/30 focus:outline-none"
                      aria-label="Edit log entry content"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(note.id)}
                        className="rounded-lg bg-gradient-to-r from-primary to-accent-cyan px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="rounded-lg border border-card-border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                      {note.content}
                    </p>
                    <div className="mt-4 border-t border-card-border pt-3">
                      <p className="text-xs text-muted/70">
                        Log Entry:{" "}
                        {note.updatedAt !== note.createdAt
                          ? formatDate(note.updatedAt)
                          : formatDate(note.createdAt)}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleStartEdit(note.id, note.content)
                          }
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-primary transition-all duration-200 hover:bg-primary/10"
                          aria-label={`Edit log entry from ${formatDate(note.createdAt)}`}
                        >
                          <Edit3
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(note.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10"
                          aria-label={`Delete log entry from ${formatDate(note.createdAt)}`}
                        >
                          <Trash2
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          Delete
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* Delete Confirmation */}
                {deleteConfirmId === note.id && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/80 backdrop-blur-sm">
                    <div className="rounded-lg border border-red-500/30 bg-card-bg p-5 text-center shadow-[0_0_20px_rgba(239,68,68,0.15)]">
                      <p className="mb-4 text-sm font-medium text-foreground">
                        Delete this log entry?
                      </p>
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteConfirm(note.id)}
                          className="rounded-lg bg-red-500/90 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-500"
                        >
                          Delete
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
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

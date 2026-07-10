"use client";

import { useState } from "react";
import { useQuickNotes } from "../hooks/useQuickNotes";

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
        <h1
          id="notes-heading"
          className="text-2xl font-bold text-foreground sm:text-3xl"
        >
          Quick Notes 📝
        </h1>
        <p className="mt-1 text-muted">
          Jot down definitions, formulas, reminders, and more.
        </p>
      </section>

      {/* Add Note Form */}
      <section
        aria-label="Create a new note"
        className="rounded-xl border border-card-border bg-card-bg p-5 shadow-sm"
      >
        <form onSubmit={handleAddNote} className="space-y-3">
          <label htmlFor="new-note" className="sr-only">
            New note content
          </label>
          <textarea
            id="new-note"
            value={newNoteContent}
            onChange={(e) => setNewNoteContent(e.target.value)}
            placeholder="Write a quick note..."
            rows={3}
            className="w-full resize-none rounded-lg border border-card-border bg-background px-4 py-3 text-foreground placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-5 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <span aria-hidden="true">+</span>
              Add Note
            </button>
          </div>
        </form>
      </section>

      {/* Notes Grid */}
      <section aria-label="Notes list">
        {notes.length === 0 ? (
          <div className="rounded-xl border border-card-border bg-card-bg p-10 text-center">
            <p className="text-lg text-muted">
              No notes yet. Create your first note above!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <article
                key={note.id}
                className="relative flex flex-col justify-between rounded-xl border border-card-border bg-card-bg p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                {editingId === note.id ? (
                  <div className="space-y-3">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={4}
                      className="w-full resize-none rounded-lg border border-card-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      aria-label="Edit note content"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(note.id)}
                        className="rounded-lg bg-gradient-to-r from-gradient-start to-gradient-end px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="rounded-lg border border-card-border px-3 py-1.5 text-xs font-medium text-muted hover:text-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="whitespace-pre-wrap text-sm text-foreground">
                      {note.content}
                    </p>
                    <div className="mt-4 border-t border-card-border pt-3">
                      <p className="text-xs text-muted">
                        {note.updatedAt !== note.createdAt
                          ? `Updated: ${formatDate(note.updatedAt)}`
                          : `Created: ${formatDate(note.createdAt)}`}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleStartEdit(note.id, note.content)
                          }
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                          aria-label={`Edit note from ${formatDate(note.createdAt)}`}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(note.id)}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                          aria-label={`Delete note from ${formatDate(note.createdAt)}`}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* Delete Confirmation */}
                {deleteConfirmId === note.id && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60">
                    <div className="rounded-lg bg-card-bg p-4 text-center shadow-lg">
                      <p className="mb-3 text-sm font-medium text-foreground">
                        Delete this note?
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteConfirm(note.id)}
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
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

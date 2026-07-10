"use client";

import { useLocalStorage } from "./useLocalStorage";
import { QuickNote } from "../types";

export function useQuickNotes() {
  const [notes, setNotes] = useLocalStorage<QuickNote[]>(
    "focusforge-notes",
    []
  );

  const addNote = (content: string) => {
    const now = new Date().toISOString();
    const newNote: QuickNote = {
      id: crypto.randomUUID(),
      content,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [...prev, newNote]);
  };

  const editNote = (id: string, content: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, content, updatedAt: new Date().toISOString() } : n
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return {
    notes,
    addNote,
    editNote,
    deleteNote,
  };
}

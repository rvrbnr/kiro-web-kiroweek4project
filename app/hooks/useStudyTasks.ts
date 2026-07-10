"use client";

import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { StudyTask } from "../types";

export function useStudyTasks() {
  const [tasks, setTasks] = useLocalStorage<StudyTask[]>(
    "focusforge-tasks",
    []
  );

  const addTask = (text: string) => {
    const newTask: StudyTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  return {
    tasks,
    completedCount,
    addTask,
    toggleTask,
    deleteTask,
  };
}

export interface Reviewer {
  id: string;
  subject: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: number;
  status: "not-started" | "in-progress" | "completed";
  createdAt: string;
}

export interface StudyTask {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface QuickNote {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudySession {
  date: string;
  duration: number; // in minutes
}

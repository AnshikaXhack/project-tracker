import { create } from "zustand";

export type Task = {
  id: string;
  title: string;
  status: "todo" | "inprogress" | "review" | "done";
  priority: "low" | "medium" | "high" | "critical";
  assignee: string;
  startDate?: number;
  dueDate: number;
};

type Store = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
};

export const useTaskStore = create<Store>((set) => ({
  tasks: [
    {
      id: "1",
      title: "Design Landing Page",
      status: "todo",
      priority: "high",
      assignee: "Alice",
      startDate: Date.now(),
      dueDate: Date.now() + 3 * 24 * 60 * 60 * 1000, // 3 days from now
    },
    {
      id: "2",
      title: "Implement Auth Flow",
      status: "inprogress",
      priority: "critical",
      assignee: "Bob",
      startDate: Date.now() - 1 * 24 * 60 * 60 * 1000, // started 1 day ago
      dueDate: Date.now() + 5 * 24 * 60 * 60 * 1000,
    },
    {
      id: "3",
      title: "Setup Database",
      status: "review",
      priority: "medium",
      assignee: "Charlie",
      startDate: Date.now() - 2 * 24 * 60 * 60 * 1000,
      dueDate: Date.now() + 2 * 24 * 60 * 60 * 1000,
    },
    {
      id: "4",
      title: "Deploy to Production",
      status: "done",
      priority: "high",
      assignee: "Dana",
      startDate: Date.now() - 5 * 24 * 60 * 60 * 1000,
      dueDate: Date.now() - 1 * 24 * 60 * 60 * 1000, // completed yesterday
    },
  ],
  setTasks: (tasks) => set({ tasks }),
  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),
}));
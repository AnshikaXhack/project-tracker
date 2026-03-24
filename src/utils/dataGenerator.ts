import type { Task } from "../store/useTaskStore";

const statuses = ["todo", "inprogress", "review", "done"] as const;
const priorities = ["low", "medium", "high", "critical"] as const;
const users = ["AJ", "SK", "RK", "PM", "TS", "NV"];

export function generateTasks(count = 500): Task[] {
  const now = Date.now();

  return Array.from({ length: count }).map((_, i) => {
    const startOffset = Math.floor(Math.random() * 5) * 86400000; // 0–5 days ago
    const duration = Math.floor(Math.random() * 10 + 1) * 86400000; // 1–10 days

    const start = now - startOffset;
    const due = start + duration;

    return {
      id: `task-${i}`,
      title: `Task ${i}`,
      status: statuses[Math.floor(Math.random() * 4)],
      priority: priorities[Math.floor(Math.random() * 4)],
      assignee: users[Math.floor(Math.random() * users.length)],
      startDate: Math.random() > 0.2 ? start : undefined,
      dueDate: due,
    };
  });
}
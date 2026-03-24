import { useEffect, useState } from "react";
import { useTaskStore } from "../store/useTaskStore";

const users = [
  { userId: "A", color: "#ef4444" },
  { userId: "B", color: "#3b82f6" },
  { userId: "C", color: "#10b981" },
  { userId: "D", color: "#f59e0b" },
];

export function usePresence() {
  const { tasks } = useTaskStore();
  
  const [presence, setPresence] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const activeUsers = users
        .slice(0, Math.floor(Math.random() * 3) + 2)
        .map((u) => ({
          ...u,
          taskId: tasks[Math.floor(Math.random() * tasks.length)]?.id,
        }));

      setPresence(activeUsers);
    }, 2000);

    return () => clearInterval(interval);
  }, [tasks]);

  return presence;
}
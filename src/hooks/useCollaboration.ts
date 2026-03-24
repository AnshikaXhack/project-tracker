import { useEffect, useState } from "react";

const users = [
  { id: 1, color: "bg-red-400" },
  { id: 2, color: "bg-blue-400" },
];

export function useCollaboration(tasks: any[]) {
  const [state, setState] = useState<any[]>([]);

  useEffect(() => {
    const i = setInterval(() => {
      setState(users.map(u => ({
        ...u,
        taskId: tasks[Math.floor(Math.random() * tasks.length)]?.id
      })));
    }, 2000);

    return () => clearInterval(i);
  }, [tasks]);

  return state;
}
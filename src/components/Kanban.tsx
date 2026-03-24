import { useState } from "react";
import TaskCard from "./TaskCard";
import { useDrag } from "../hooks/useDrag";
import { usePresence } from "../hooks/usePresence";
import FilterBar from "./FilterBar";
import { useFilterStore } from "../store/useFilterStore";
import { useTaskStore } from "../store/useTaskStore";
import type { Task } from "../store/useTaskStore";

const columns = ["todo", "inprogress", "review", "done"];

const ROW_HEIGHT = 90; // adjust if needed

export default function Kanban() {
  const { tasks, updateTask } = useTaskStore();
  const presence = usePresence();
  const { filters } = useFilterStore();

  const { start: startDrag } = useDrag((id, status) => {
    updateTask(id, { status: status as any });
  });

  return (
    <div className="p-3">
      {/* 🔍 FILTER BAR */}
      <FilterBar />

      {/* 👥 COLLABORATION BAR */}
      <div className="mb-4 flex items-center gap-2 text-sm text-gray-600 flex-wrap">
        <div className="flex -space-x-2">
          {presence.slice(0, 3).map((u) => (
            <div
              key={u.userId}
              className="w-7 h-7 rounded-full text-white text-xs flex items-center justify-center border-2 border-white"
              style={{ backgroundColor: u.color }}
            >
              {u.userId}
            </div>
          ))}

          {presence.length > 3 && (
            <div className="w-7 h-7 bg-gray-400 text-white text-xs flex items-center justify-center rounded-full border-2 border-white">
              +{presence.length - 3}
            </div>
          )}
        </div>

        <span>{presence.length} people are viewing this board</span>
      </div>

      {/* 📊 KANBAN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col) => {
          // 🔹 FILTER + SORT (same logic)
          const filtered = tasks
            .filter((t: Task) => t.status === col)
            .filter((t: Task) =>
              (!filters?.status?.length ||
                filters.status.includes(t.status)) &&
              (!filters?.priority?.length ||
                filters.priority.includes(t.priority)) &&
              (!filters?.assignee?.length ||
                filters.assignee.includes(t.assignee))
            )
            .sort((a: Task, b: Task) => a.dueDate - b.dueDate);

          // 🔹 Virtual scroll state
          const [scrollTop, setScrollTop] = useState(0);

          const visibleCount = Math.ceil(
            (window.innerHeight - 200) / ROW_HEIGHT
          );

          const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
          const endIndex = startIndex + visibleCount + 5;

          const visibleTasks = filtered.slice(startIndex, endIndex);

          return (
            <div
              key={col}
              data-column={col}
              onScroll={(e) =>
                setScrollTop((e.target as HTMLDivElement).scrollTop)
              }
              className="bg-gray-100 p-3 rounded-xl h-[calc(100vh-180px)] overflow-auto"
            >
              <h2 className="font-bold mb-3 capitalize">{col}</h2>

              {/* 🔹 Total height spacer */}
              <div style={{ height: filtered.length * ROW_HEIGHT }}>
                {/* 🔹 Visible items */}
                <div
                  style={{
                    transform: `translateY(${startIndex * ROW_HEIGHT}px)`,
                  }}
                >
                  {visibleTasks.map((task: Task) => (
                    <div
                      key={task.id}
                      onPointerDown={(e) => startDrag(e, task)}
                      style={{ height: ROW_HEIGHT }}
                    >
                      <TaskCard task={task} presence={presence} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
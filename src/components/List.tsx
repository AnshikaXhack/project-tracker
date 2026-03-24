import { useState } from "react";
import { useTaskStore } from "../store/useTaskStore";
import { useVirtualScroll } from "../hooks/useVirtualScroll";

export default function List() {
  const { tasks } = useTaskStore();

  const [sortKey, setSortKey] = useState<"title" | "priority" | "dueDate">("title");
  const [asc, setAsc] = useState(true);

  const priorityOrder: any = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  // 🔹 SORTING (same logic, optimized)
  const sorted = [...tasks].sort((a, b) => {
    let val = 0;

    if (sortKey === "title") val = a.title.localeCompare(b.title);
    if (sortKey === "priority")
      val = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (sortKey === "dueDate") val = a.dueDate - b.dueDate;

    return asc ? val : -val;
  });

  const rowHeight = 50;

  // 🔥 Virtual Scroll Hook
  const vs = useVirtualScroll(sorted.length, rowHeight);

  const visible = sorted.slice(vs.start, vs.end);

  const toggleSort = (key: "title" | "priority" | "dueDate") => {
    if (sortKey === key) setAsc(!asc);
    else {
      setSortKey(key);
      setAsc(true);
    }
  };

  return (
    <div
      className="h-full overflow-auto border rounded-lg"
      onScroll={(e) =>
        vs.setScrollTop((e.target as HTMLDivElement).scrollTop)
      }
    >
      {/* 🔹 HEADER */}
      <div className="flex bg-gray-100 text-sm font-semibold sticky top-0 z-10">
        <div
          className="flex-1 p-2 cursor-pointer"
          onClick={() => toggleSort("title")}
        >
          Title
        </div>

        <div
          className="w-32 p-2 cursor-pointer"
          onClick={() => toggleSort("priority")}
        >
          Priority
        </div>

        <div
          className="w-40 p-2 cursor-pointer"
          onClick={() => toggleSort("dueDate")}
        >
          Due Date
        </div>
      </div>

      {/* 🔹 VIRTUAL CONTAINER */}
      <div style={{ height: vs.totalHeight, position: "relative" }}>
        <div
          style={{
            transform: `translateY(${vs.offset}px)`,
            position: "absolute",
            width: "100%",
          }}
        >
          {visible.map((task) => (
            <div
              key={task.id}
              className="flex border-b text-sm h-[50px] items-center px-2"
            >
              <div className="flex-1">{task.title}</div>
              <div className="w-32">{task.priority}</div>
              <div className="w-40">
                {new Date(task.dueDate).toDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { useRef, useEffect, useState } from "react";
import { useTaskStore } from "../store/useTaskStore";

export default function Timeline() {
  const { tasks } = useTaskStore();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(1000);

  // 🔹 Responsive width
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth || 1000);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  if (!tasks?.length) return <div>No tasks</div>;

  const minDate = Math.min(
    ...tasks.map((t) => t.startDate || t.dueDate)
  );

  const maxDate = Math.max(...tasks.map((t) => t.dueDate));

  const totalDays = Math.max(
    1,
    (maxDate - minDate) / 86400000
  );

  const pxPerDay = width / totalDays;

  return (
    <div className="h-full flex flex-col border rounded-xl overflow-hidden">

      {/* 🔹 Horizontal Scroll */}
      <div
        ref={containerRef}
        className="flex-1 w-full overflow-x-auto"
      >
        <div
          className="relative bg-gray-100 min-w-full"
          style={{
            width: Math.max(width, totalDays * 40),
            minHeight: tasks.length * 50 + 80, // 🔥 important
          }}
        >
          {/* 🔹 Date Header */}
          <div className="sticky top-0 z-10 bg-gray-100 h-10 border-b">
            {Array.from({ length: Math.ceil(totalDays) }).map((_, i) => {
              const date = new Date(minDate + i * 86400000);

              return (
                <div
                  key={i}
                  className="absolute text-xs text-gray-600"
                  style={{
                    top: 10,
                    left: i * pxPerDay,
                    transform: "translateX(-50%)",
                  }}
                >
                  {date.getDate()}
                </div>
              );
            })}
          </div>

          {/* 🔹 Grid lines */}
          {Array.from({ length: Math.ceil(totalDays) }).map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 border-l border-gray-300"
              style={{ left: i * pxPerDay }}
            />
          ))}

          {/* 🔹 Task Bars */}
          {tasks.map((task, i) => {
            const taskStart = task.startDate || task.dueDate;
            const taskEnd = task.dueDate;

            const left =
              ((taskStart - minDate) / 86400000) * pxPerDay;

            const widthPx =
              ((taskEnd - taskStart) / 86400000) * pxPerDay;

            return (
              <div
                key={task.id}
                title={task.title}
                className="absolute h-7 bg-blue-500 rounded text-xs text-white flex items-center px-2 shadow"
                style={{
                  top: i * 45 + 50,
                  left,
                  width: Math.max(widthPx, 20),
                }}
              >
                {widthPx > 60 ? task.title : ""}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
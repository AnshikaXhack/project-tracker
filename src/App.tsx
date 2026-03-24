import { useEffect, useState } from "react";
import { generateTasks } from "./utils/dataGenerator";
import { useTaskStore } from "./store/useTaskStore";

import { lazy, Suspense } from "react";

const Kanban = lazy(() => import("./components/Kanban"));
const List = lazy(() => import("./components/List"));
const Timeline = lazy(() => import("./components/Timeline"));

export default function App() {
  const { setTasks } = useTaskStore();
  const [view, setView] = useState("kanban");

 useEffect(() => {
  const data = generateTasks(500);
 
  setTasks(data);
}, []);

 return (
  <div className="h-screen flex flex-col">
    
    {/* 🔹 Top bar */}
    <div className="p-4 border-b">
      <div className="flex gap-2">
        <button onClick={() => setView("kanban")}>Kanban</button>
        <button onClick={() => setView("list")}>List</button>
        <button onClick={() => setView("timeline")}>Timeline</button>
      </div>
    </div>

    {/* 🔹 Content fills FULL screen */}
    <div className="flex-1 overflow-hidden p-4">
     <Suspense fallback={<div>Loading...</div>}>
  {view === "kanban" && <Kanban />}
  {view === "list" && <List />}
  {view === "timeline" && <Timeline />}
</Suspense>
    </div>

  </div>
)}
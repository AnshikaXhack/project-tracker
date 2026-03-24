import { useFilterStore } from "../store/useFilterStore";

const statuses = ["todo", "inprogress", "review", "done"];
const priorities = ["low", "medium", "high", "critical"];
const assignees = ["A", "B", "C", "D", "E", "F"];

export default function FilterBar() {

  // ✅ ADD THIS (MISSING PART)
  const { filters, setFilters, clearFilters } = useFilterStore();

  type FilterKey = "status" | "priority" | "assignee";

 const toggle = (key: FilterKey, value: string) => {
  const arr = filters[key];

  if (arr.includes(value)) {
    setFilters({
      [key]: arr.filter((v) => v !== value),
    });
  } else {
    setFilters({
      [key]: [...arr, value],
    });
  }
};
const hasFilters =
  filters.status.length > 0 ||
  filters.priority.length > 0 ||
  filters.assignee.length > 0;

  return (
    <div className="mb-4 flex flex-wrap gap-2 items-center">
      {/* STATUS */}
      {statuses.map((s) => (
        <button
          key={s}
          onClick={() => toggle("status", s)}
          className={`px-3 py-1 rounded border ${
            filters.status.includes(s)
              ? "bg-blue-500 text-white"
              : "bg-white"
          }`}
        >
          {s}
        </button>
      ))}

      {/* PRIORITY */}
      {priorities.map((p) => (
        <button
          key={p}
          onClick={() => toggle("priority", p)}
          className={`px-3 py-1 rounded border ${
            filters.priority.includes(p)
              ? "bg-purple-500 text-white"
              : "bg-white"
          }`}
        >
          {p}
        </button>
      ))}

      {/* ASSIGNEE */}
      {assignees.map((a) => (
        <button
          key={a}
          onClick={() => toggle("assignee", a)}
          className={`px-3 py-1 rounded border ${
            filters.assignee.includes(a)
              ? "bg-green-500 text-white"
              : "bg-white"
          }`}
        >
          {a}
        </button>
      ))}

      {/* CLEAR */}
      {hasFilters && (
        <button
          onClick={clearFilters}
          className="ml-4 text-red-500 underline"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
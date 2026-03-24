export default function TaskCard({ task, presence = [] }: any) {
  const isOverdue = task.dueDate < Date.now();

  // 🔥 Get users currently on this task
  const usersOnTask = presence.filter((p: any) => p.taskId === task.id);

  return (
    <div className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition mb-3 border border-gray-100">
      <h3 className="font-semibold text-sm mb-2">{task.title}</h3>

      <div className="flex justify-between items-center text-xs">
        <span className="bg-gray-100 px-2 py-1 rounded">
          {task.assignee}
        </span>

        <span
          className={`px-2 py-1 rounded ${
            isOverdue ? "text-red-500 bg-red-50" : "text-gray-500 bg-gray-50"
          }`}
        >
          {isOverdue
            ? "Overdue"
            : new Date(task.dueDate).toDateString()}
        </span>
      </div>

      {/* 🔥 Collaboration Avatars */}
      {usersOnTask.length > 0 && (
        <div className="flex -space-x-2 mt-3">
          {usersOnTask.slice(0, 2).map((user: any) => (
            <div
              key={user.userId}
              className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center border-2 border-white"
              style={{ backgroundColor: user.color }}
            >
              {user.userId[0].toUpperCase()}
            </div>
          ))}

          {/* +X overflow */}
          {usersOnTask.length > 2 && (
            <div className="w-6 h-6 bg-gray-400 text-white text-xs flex items-center justify-center rounded-full border-2 border-white">
              +{usersOnTask.length - 2}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
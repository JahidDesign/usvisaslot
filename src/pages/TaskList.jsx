const statusColors = {
  pending: "#f97316",
  "in-progress": "#0ea5e9",
  completed: "#22c55e"
};

const priorityColors = {
  low: "#6b7280",
  medium: "#eab308",
  high: "#ef4444"
};

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) {
    return <div>No tasks yet. Add your first task above.</div>;
  }

  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      {tasks.map((task) => (
        <div
          key={task._id}
          style={{
            borderRadius: "0.75rem",
            border: "1px solid #e5e7eb",
            padding: "0.75rem 0.9rem",
            background: "#ffffff"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "0.75rem",
              alignItems: "flex-start"
            }}
          >
            <div>
              <div
                style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: 4 }}
              >
                {task.title}
              </div>
              {task.description && (
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "#6b7280",
                    marginBottom: 4
                  }}
                >
                  {task.description}
                </div>
              )}
              <div style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem" }}>
                <span
                  style={{
                    padding: "2px 8px",
                    borderRadius: 999,
                    color: "white",
                    backgroundColor: statusColors[task.status] || "#6b7280"
                  }}
                >
                  {task.status}
                </span>
                <span
                  style={{
                    padding: "2px 8px",
                    borderRadius: 999,
                    color: "white",
                    backgroundColor: priorityColors[task.priority] || "#6b7280"
                  }}
                >
                  {task.priority} priority
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button
                onClick={() => onEdit(task)}
                style={{
                  padding: "0.25rem 0.5rem",
                  borderRadius: "0.4rem",
                  border: "1px solid #e5e7eb",
                  background: "#f9fafb",
                  fontSize: "0.75rem",
                  cursor: "pointer"
                }}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task._id)}
                style={{
                  padding: "0.25rem 0.5rem",
                  borderRadius: "0.4rem",
                  border: "none",
                  background: "#ef4444",
                  color: "white",
                  fontSize: "0.75rem",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

const Tasks = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (data) => {
    try {
      const res = await api.post("/tasks", data);
      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      setError("Failed to create task");
    }
  };

  const handleUpdate = async (data) => {
    if (!editingTask) return;
    try {
      const res = await api.put(`/tasks/${editingTask._id}`, data);
      setTasks((prev) =>
        prev.map((t) => (t._id === editingTask._id ? res.data : t))
      );
      setEditingTask(null);
    } catch (err) {
      setError("Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError("Failed to delete task");
    }
  };

  return (
    <div className="app-container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "0.75rem",
          marginBottom: "1rem",
          alignItems: "center"
        }}
      >
        <div>
          <div style={{ fontWeight: 600, fontSize: "1.1rem" }}>
            Task Manager
          </div>
          <div style={{ fontSize: "0.85rem", color: "#6b7280" }}>
            Hello, {user?.name}
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            padding: "0.4rem 0.7rem",
            borderRadius: "999px",
            border: "1px solid #e5e7eb",
            background: "#f9fafb",
            fontSize: "0.8rem",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      <div className="card">
        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "0.4rem 0.7rem",
              borderRadius: "0.5rem",
              marginBottom: "0.75rem",
              fontSize: "0.8rem"
            }}
          >
            {error}
          </div>
        )}

        <TaskForm
          onSubmit={editingTask ? handleUpdate : handleCreate}
          initialData={editingTask}
          isEditing={!!editingTask}
          onCancel={() => setEditingTask(null)}
        />

        {loading ? (
          <div>Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={(task) => setEditingTask(task)}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
};

export default Tasks;

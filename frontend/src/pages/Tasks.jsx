
import { useEffect, useState } from "react";
import Sidebar from "../Sidebar.jsx";

const API = "http://localhost:5000/api/tasks";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Job Search");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
const [editTitle, setEditTitle] = useState("");
  const [filter, setFilter] = useState("All");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const response = await fetch(API, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setTasks(data);
    } catch (error) {
      alert(error.message || "Unable to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          category,
          priority,
          dueDate: dueDate || null,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setTitle("");
      setDescription("");
      setCategory("Job Search");
      setPriority("Medium");
      setDueDate("");
      await fetchTasks();
    } catch (error) {
      alert(error.message || "Unable to add task");
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: !task.completed }),
      });

      if (!response.ok) throw new Error("Unable to update task");
      await fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

const startEdit = (task) => {
  setEditingId(task._id);
  setEditTitle(task.title);
};

const saveEdit = async (id) => {
  try {
    const response = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: editTitle }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    setEditingId(null);
    setEditTitle("");
    await fetchTasks();
  } catch (error) {
    alert(error.message || "Unable to update task");
  }
};

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Unable to delete task");
      await fetchTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="pipeline-page">
          <div className="pipeline-heading">
            <h1>Task Manager</h1>
            <p>Organize your job search and career goals.</p>
          </div>

          <div className="task-stats">
            <div className="task-stat-card">
              <h3>{tasks.length}</h3>
              <p>Total Tasks</p>
            </div>
            <div className="task-stat-card">
              <h3>{tasks.filter((t) => !t.completed).length}</h3>
              <p>Pending</p>
            </div>
            <div className="task-stat-card">
              <h3>{tasks.filter((t) => t.completed).length}</h3>
              <p>Completed</p>
            </div>
          </div>

          <div className="settings-card task-form-card">
            <h2>Add New Task</h2>

            <form className="application-form" onSubmit={handleAddTask}>
              <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
              />

              <div className="task-form-grid">
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option>Job Search</option>
                  <option>Interview Preparation</option>
                  <option>Follow-up</option>
                  <option>Learning</option>
                </select>

                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>

                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>

              <button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add Task"}
              </button>
            </form>
          </div>

          <div className="task-list-section">
            <div className="task-list-header">
              <h2>Your Tasks</h2>

              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="settings-card">
                <p>No tasks found. Add your first task!</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div className="task-item" key={task._id}>
                  <div className="task-item-content">
                    <div className="task-title-row">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task)}
                      />
                     
{editingId === task._id ? (
  <div className="task-edit-box">
    <input
      type="text"
      value={editTitle}
      onChange={(e) => setEditTitle(e.target.value)}
      autoFocus
    />
    <button onClick={() => saveEdit(task._id)}>Save</button>
    <button onClick={() => setEditingId(null)}>Cancel</button>
  </div>
) : (
  <h3 className={task.completed ? "task-completed" : ""}>
    {task.title}
  </h3>
)}

                    </div>

                    <p>{task.description}</p>

                    <div className="task-meta">
                      <span>{task.category}</span>
                      <span className={`priority-${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>
                      {task.dueDate && (
                        <span>
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                      <button
  className="task-edit"
  onClick={() => startEdit(task)}
>
  Edit
</button>
                  <button
                    className="task-delete"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Tasks;

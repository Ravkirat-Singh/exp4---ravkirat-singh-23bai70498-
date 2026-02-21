import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTask,
  deleteTask,
  toggleTask,
  editTask,
  setFilter,
  clearCompleted,
} from "../redux/taskSlice";
import "../styles/taskManager.css";

function TaskManager() {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector((state) => state.tasks);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch(addTask(inputValue.trim()));
      setInputValue("");
    }
  };

  const handleEditStart = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const handleEditSave = (id) => {
    if (editingText.trim()) {
      dispatch(editTask({ id, text: editingText.trim() }));
      setEditingId(null);
      setEditingText("");
    }
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="task-manager-container">
      {/* Header */}
      <div className="tm-header">
        <div className="tm-header-content">
          <h1 className="tm-title">✓ Task Master</h1>
          <p className="tm-subtitle">Stay organized and productive</p>
        </div>
      </div>

      {/* Stats */}
      <div className="tm-stats">
        <div className="stat-card">
          <div className="stat-number">{tasks.length}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card active">
          <div className="stat-number">{activeCount}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card completed">
          <div className="stat-number">{completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAddTask} className="tm-input-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
          className="tm-input"
        />
        <button type="submit" className="tm-add-btn">
          + Add Task
        </button>
      </form>

      {/* Filter Buttons */}
      <div className="tm-filters">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("all"))}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("active"))}
        >
          Active
        </button>
        <button
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("completed"))}
        >
          Completed
        </button>
        {completedCount > 0 && (
          <button
            className="filter-btn clear-btn"
            onClick={() => dispatch(clearCompleted())}
          >
            Clear Completed
          </button>
        )}
      </div>

      {/* Tasks List */}
      <div className="tm-tasks-container">
        {filteredTasks.length === 0 ? (
          <div className="tm-empty-state">
            <div className="empty-icon">📋</div>
            <p>
              {filter === "completed"
                ? "No completed tasks yet"
                : filter === "active"
                  ? "No active tasks"
                  : "No tasks yet. Start by adding one!"}
            </p>
          </div>
        ) : (
          <ul className="tm-tasks-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className={`task-item ${task.completed ? "completed" : ""}`}>
                <div className="task-checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => dispatch(toggleTask(task.id))}
                    className="task-checkbox"
                  />
                </div>

                {editingId === task.id ? (
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="task-edit-input"
                    autoFocus
                    onBlur={() => handleEditSave(task.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleEditSave(task.id);
                      if (e.key === "Escape") setEditingId(null);
                    }}
                  />
                ) : (
                  <div className="task-content" onClick={() => handleEditStart(task)}>
                    <span className="task-text">{task.text}</span>
                    {task.completed && <span className="completed-badge">✓</span>}
                  </div>
                )}

                <button
                  className="task-delete-btn"
                  onClick={() => dispatch(deleteTask(task.id))}
                  title="Delete task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer */}
      <div className="tm-footer">
        <p>
          {activeCount > 0
            ? `${activeCount} ${activeCount === 1 ? "item" : "items"} remaining`
            : "All tasks completed! 🎉"}
        </p>
      </div>
    </div>
  );
}

export default TaskManager;

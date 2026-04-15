function formatDate(value) {
  if (!value) {
    return "No due date";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "No due date";
  }

  return date.toLocaleDateString();
}

function TaskItem({ task, onEdit, onDelete, onToggle, isBusy }) {
  const isCompleted = task.status === "completed";

  return (
    <article className={`task-item ${isCompleted ? "done" : ""}`}>
      <div className="task-head">
        <h3>{task.title}</h3>
        <span className={`badge ${isCompleted ? "ok" : "pending"}`}>
          {isCompleted ? "Completed" : "Pending"}
        </span>
      </div>

      <p>{task.description || "No description added yet."}</p>

      <div className="task-meta">
        <span>Due: {formatDate(task.dueDate)}</span>
      </div>

      <div className="task-actions">
        <button
          className="btn secondary"
          type="button"
          onClick={() => onToggle(task)}
          disabled={isBusy}
        >
          Mark as {isCompleted ? "Pending" : "Completed"}
        </button>
        <button
          className="btn ghost"
          type="button"
          onClick={() => onEdit(task)}
          disabled={isBusy}
        >
          Edit
        </button>
        <button
          className="btn danger"
          type="button"
          onClick={() => onDelete(task.id)}
          disabled={isBusy}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;

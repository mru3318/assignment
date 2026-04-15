import { useEffect, useState } from "react";
import { showValidationAlert } from "../services/alerts";

const initialFormState = {
  title: "",
  description: "",
  dueDate: "",
};

function toDateInputValue(value) {
  if (!value) {
    return "";
  }

  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  return parsed.toISOString().slice(0, 10);
}

function TaskForm({ onSubmit, isSubmitting, editingTask, onCancelEdit }) {
  const [values, setValues] = useState(initialFormState);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editingTask) {
      setValues(initialFormState);
      return;
    }

    setValues({
      title: editingTask.title || "",
      description: editingTask.description || "",
      dueDate: toDateInputValue(editingTask.dueDate),
    });
  }, [editingTask]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: value,
    }));
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!values.title.trim()) {
      setError("Task title is required.");
      showValidationAlert("Task title is required.");
      return;
    }

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      dueDate: values.dueDate || null,
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="field-grid">
        <label className="field">
          <span>Title</span>
          <input
            name="title"
            type="text"
            placeholder="Prepare sprint demo"
            value={values.title}
            onChange={handleChange}
            maxLength={120}
          />
        </label>

        <label className="field">
          <span>Due date</span>
          <input
            name="dueDate"
            type="date"
            value={values.dueDate}
            onChange={handleChange}
          />
        </label>
      </div>

      <label className="field">
        <span>Description</span>
        <textarea
          name="description"
          rows={3}
          placeholder="Add key details for this task"
          value={values.description}
          onChange={handleChange}
          maxLength={300}
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="task-form-actions">
        <button className="btn primary" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : editingTask
              ? "Update task"
              : "Add task"}
        </button>
        {editingTask && (
          <button
            className="btn ghost"
            type="button"
            onClick={onCancelEdit}
            disabled={isSubmitting}
          >
            Cancel edit
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;

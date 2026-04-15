import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import { logout } from "../store/authSlice";
import {
  confirmDangerAction,
  showErrorAlert,
  showInfoToast,
  showSuccessToast,
} from "../services/alerts";
import {
  createTask,
  deleteTask,
  fetchTasks,
  toggleTaskStatus,
  updateTask,
} from "../services/api";

function normalizeTask(task) {
  const status = task.status || (task.completed ? "completed" : "pending");
  return {
    id: task.id || task._id,
    title: task.title || task.name || "",
    description: task.description || "",
    status,
    dueDate: task.dueDate || task.due_date || null,
  };
}

function DashboardPage() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const summary = useMemo(() => {
    const completed = tasks.filter(
      (task) => task.status === "completed",
    ).length;
    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
    };
  }, [tasks]);

  useEffect(() => {
    let active = true;

    async function loadTasks() {
      setIsLoading(true);

      try {
        const response = await fetchTasks(token);
        const rawTasks = Array.isArray(response)
          ? response
          : response?.tasks || [];
        if (active) {
          setTasks(rawTasks.map(normalizeTask));
        }
      } catch (loadError) {
        if (active) {
          showErrorAlert(loadError.message, "Failed to Load Tasks");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    loadTasks();

    return () => {
      active = false;
    };
  }, [token]);

  async function handleCreateOrUpdate(values) {
    setIsSaving(true);

    try {
      if (editingTask) {
        const response = await updateTask(editingTask.id, values, token);
        const updated = normalizeTask(response?.task || response);
        setTasks((current) =>
          current.map((task) => (task.id === editingTask.id ? updated : task)),
        );
        setEditingTask(null);
        showSuccessToast("Task updated.");
      } else {
        const response = await createTask(values, token);
        const newTask = normalizeTask(response?.task || response);
        setTasks((current) => [newTask, ...current]);
        showSuccessToast("Task created.");
      }
    } catch (saveError) {
      showErrorAlert(saveError.message, "Failed to Save Task");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(taskId) {
    const isConfirmed = await confirmDangerAction({
      title: "Delete this task?",
      text: "This action cannot be undone.",
      confirmButtonText: "Delete",
    });

    if (!isConfirmed) {
      return;
    }

    try {
      await deleteTask(taskId, token);
      setTasks((current) => current.filter((task) => task.id !== taskId));
      if (editingTask?.id === taskId) {
        setEditingTask(null);
      }
      showSuccessToast("Task deleted.");
    } catch (deleteError) {
      showErrorAlert(deleteError.message, "Failed to Delete Task");
    }
  }

  async function handleToggle(task) {
    const nextStatus = task.status === "completed" ? "pending" : "completed";

    try {
      const response = await toggleTaskStatus(task.id, nextStatus, token);
      const updated = normalizeTask(response?.task || response);
      setTasks((current) =>
        current.map((item) => (item.id === task.id ? updated : item)),
      );
      showInfoToast(
        nextStatus === "completed"
          ? "Task marked as completed."
          : "Task marked as pending.",
      );
    } catch (toggleError) {
      showErrorAlert(toggleError.message, "Failed to Update Status");
    }
  }

  async function handleLogout() {
    const isConfirmed = await confirmDangerAction({
      title: "Logout now?",
      text: "You will need to log in again to access your dashboard.",
      confirmButtonText: "Logout",
    });

    if (!isConfirmed) {
      return;
    }

    dispatch(logout());
    showInfoToast("Logged out successfully.");
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-top">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>{user?.name ? `${user.name}'s Tasks` : "Your Tasks"}</h1>
        </div>
        <button className="btn ghost" type="button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="stats-grid">
        <article>
          <h2>{summary.total}</h2>
          <p>Total tasks</p>
        </article>
        <article>
          <h2>{summary.completed}</h2>
          <p>Completed</p>
        </article>
        <article>
          <h2>{summary.pending}</h2>
          <p>Pending</p>
        </article>
      </section>

      <section className="card">
        <h2>{editingTask ? "Edit task" : "Create a task"}</h2>
        <TaskForm
          onSubmit={handleCreateOrUpdate}
          isSubmitting={isSaving}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />
      </section>

      <section className="task-list" aria-live="polite">
        {isLoading ? (
          <p className="card">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="card">No tasks yet. Add your first one above.</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={setEditingTask}
              onDelete={handleDelete}
              onToggle={handleToggle}
              isBusy={isSaving}
            />
          ))
        )}
      </section>
    </main>
  );
}

export default DashboardPage;

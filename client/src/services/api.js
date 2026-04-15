const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const jsonHeaders = {
  "Content-Type": "application/json",
};

function normalizeDueDateForApi(value) {
  if (!value) {
    return null;
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed.toISOString();
}

function buildTaskPayload(payload = {}) {
  const dueDate = normalizeDueDateForApi(payload.dueDate);

  return {
    ...payload,
    dueDate,
    due_date: dueDate,
  };
}

async function apiRequest(path, options = {}) {
  const { method = "GET", body, token } = options;

  const headers = {
    ...jsonHeaders,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const raw = await response.text();
  let data = null;

  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const errorMessage =
      data?.message || data?.error || "Request failed. Please try again.";
    throw new Error(errorMessage);
  }

  return data;
}

export async function registerUser(payload) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: payload,
  });
}

export async function loginUser(payload) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: payload,
  });
}

export async function fetchTasks(token) {
  return apiRequest("/tasks", { token });
}

export async function createTask(payload, token) {
  return apiRequest("/tasks", {
    method: "POST",
    body: buildTaskPayload(payload),
    token,
  });
}

export async function updateTask(id, payload, token) {
  return apiRequest(`/tasks/${id}`, {
    method: "PUT",
    body: buildTaskPayload(payload),
    token,
  });
}

export async function deleteTask(id, token) {
  return apiRequest(`/tasks/${id}`, {
    method: "DELETE",
    token,
  });
}

export async function toggleTaskStatus(id, status, token) {
  try {
    return await apiRequest(`/tasks/${id}/status`, {
      method: "PATCH",
      body: { status },
      token,
    });
  } catch {
    return apiRequest(`/tasks/${id}`, {
      method: "PATCH",
      body: { status },
      token,
    });
  }
}

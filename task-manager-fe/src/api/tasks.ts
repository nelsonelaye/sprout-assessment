import type {
  CreateTaskInput,
  Task,
  UpdateTaskStatusInput,
} from "../types/tasks.js";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(body?.error ?? "Request failed");
  }

  return body;
}

export function getTasks() {
  return request<Task[]>("/api/tasks");
}

export function createTask(input: CreateTaskInput) {
  return request<Task>("/api/tasks", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateTaskStatus({ id, status }: UpdateTaskStatusInput) {
  return request<Task>(`/api/tasks/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

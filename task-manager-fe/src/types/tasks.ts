export type TaskStatus = "Pending" | "In Progress" | "Completed";

export const TASK_STATUSES: TaskStatus[] = [
  "Pending",
  "In Progress",
  "Completed",
];

export type Task = {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  created_at: string;
};

export type CreateTaskInput = {
  title: string;
  description: string | null;
};

export type UpdateTaskStatusInput = {
  id: number;
  status: TaskStatus;
};

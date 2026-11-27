import pool from "../config/database.js";
import { HttpError } from "../middleware/error.middleware.js";
import type {
  CreateTaskInput,
  Task,
  UpdateTaskStatusInput,
} from "../types/tasks.js";

export const getTasks = async (): Promise<Task[]> => {
  try {
    const result = await pool.query<Task>(
      "SELECT id, title, description, status, created_at FROM tasks ORDER BY created_at DESC",
    );
    return result.rows;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    console.error("Error fetching tasks:", error);
    throw new HttpError(500, "Internal server error.");
  }
};

export const createTask = async ({
  title,
  description,
}: CreateTaskInput): Promise<Task> => {
  try {
    const result = await pool.query<Task>(
      "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *",
      [title, description],
    );
    const task = result.rows[0];

    if (!task) {
      throw new HttpError(500, "Failed to create task.");
    }

    return task;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    console.error("Error creating task:", error);
    throw new HttpError(500, "Internal server error.");
  }
};

export const updateTaskStatus = async ({
  id,
  status,
}: UpdateTaskStatusInput): Promise<Task> => {
  try {
    const result = await pool.query<Task>(
      "UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *",
      [status, id],
    );
    const task = result.rows[0];

    if (!task) {
      throw new HttpError(404, `Task '${id}' does not exist.`);
    }

    return task;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    console.error("Error updating task status:", error);
    throw new HttpError(500, "Internal server error.");
  }
};

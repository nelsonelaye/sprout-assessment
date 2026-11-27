import type { RequestHandler } from "express";
import { HttpError } from "../middleware/error.middleware.js";
import {
  createTask,
  getTasks,
  updateTaskStatus,
} from "../services/tasks.service.js";
import type { TaskStatus } from "../types/tasks.js";

const STATUSES: TaskStatus[] = ["Pending", "In Progress", "Completed"];

const isStatus = (value: unknown): value is TaskStatus => {
  return typeof value === "string" && STATUSES.includes(value as TaskStatus);
};

export const getTasksController: RequestHandler = async (_req, res, next) => {
  try {
    const tasks = await getTasks();
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
};

export const createTaskController: RequestHandler = async (req, res, next) => {
  try {
    const title =
      typeof req.body?.title === "string" ? req.body.title.trim() : "";
    const description =
      typeof req.body?.description === "string" ? req.body.description : null;

    if (!title) {
      throw new HttpError(400, "title is required");
    }

    const task = await createTask({ title, description });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

export const updateTaskStatusController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      throw new HttpError(400, "invalid task id");
    }

    if (!isStatus(req.body?.status)) {
      throw new HttpError(
        400,
        "status must be Pending, In Progress, or Completed",
      );
    }

    const task = await updateTaskStatus({ id, status: req.body.status });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

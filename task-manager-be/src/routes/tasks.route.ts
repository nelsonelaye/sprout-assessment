import express from "express";
import {
  createTaskController,
  getTasksController,
  updateTaskStatusController,
} from "../controller/tasks.controller.js";

const router = express.Router();

router.get("/", getTasksController);
router.post("/", createTaskController);
router.patch("/:id/status", updateTaskStatusController);

export default router;

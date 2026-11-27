import express from "express";
import taskRoutes from "./tasks.route.js";

const router = express.Router();

router.get("/", (_req, res) => {
  res.status(200).json({ message: "Sprout is live!" });
});

router.use("/tasks", taskRoutes);

export default router;

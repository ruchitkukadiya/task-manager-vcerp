import express, { Router } from "express";
import { getTasks, createTask, updateTask, removeTask } from "../controllers/tasks.ts";

const router: Router = express.Router();

router.get("/", getTasks);

router.post("/", createTask);

router.put("/:id", updateTask);

router.delete("/:id", removeTask);

export default router;
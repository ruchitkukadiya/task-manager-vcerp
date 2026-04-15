import express from "express";
import type { Application } from "express";
import cors from "cors";
import { PORT } from "./config/index.ts";
import tasksRouter from "./routes/tasks.ts";

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use("/tasks", tasksRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

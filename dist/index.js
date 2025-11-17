import * as dotenv from "dotenv";
import express from "express";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
// .env file config
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
// Middleware
// JSON request bodies
app.use(express.json());
// Root Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Task Management API is running!",
    version: "1.0",
  });
});
// Routes
// Authentication routes: /auth/register, /auth/login, etc.
app.use("/auth", authRoutes);
// Task routes: /tasks, /tasks/:id, etc. (These are protected)
app.use("/tasks", taskRoutes);
// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  // 500 Internal Server Error
  res.status(500).json({
    error: "Something went wrong on the server.",
    message: err.message,
  });
});
// Server Start
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/database");
const logger = require("./middleware/logger");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// Core Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(logger);

// Welcome & Health Check Routes
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the StudyAI API",
    endpoints: {
      health: "/api/health",
      auth: "/api/auth",
      tasks: "/api/tasks",
    },
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "StudyAI Backend",
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

// Connect to MongoDB, then start Express server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`StudyAI server running on http://localhost:${PORT}`);
  });
};

startServer();

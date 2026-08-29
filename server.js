import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import signup from "./features/signup/signup.js";
import signin from "./features/signin/signin.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// ===============================
// Database
// ===============================

connectDB();

// ===============================
// Middleware
// ===============================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// Test API
// ===============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Platonis API is running",
  });
});

// ===============================
// Authentication Routes
// ===============================

app.use("/api/signup", signup);
app.use("/api/signin", signin);

// ===============================
// 404 Handler
// ===============================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// ===============================
// Error Handler
// ===============================

app.use((error, req, res, next) => {
  console.error("Server error:", error);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// ===============================
// Start Server
// ===============================

app.listen(PORT, () => {
  console.log(`Platonis API running on port ${PORT}`);
});


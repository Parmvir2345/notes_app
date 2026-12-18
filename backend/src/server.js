import express from "express";
import notesRouter from "./routes/notes.js";
import cors from "cors";
import "dotenv/config";

import { prisma } from "./lib/prisma.js";

const app = express();

const PORT = process.env.PORT || 5001;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());
app.use("/api/notes", notesRouter);

// Test backend and database connection
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "success",
      backend: "connected",
      database: "connected",
      message: "Notes application backend is ready!",
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(500).json({
      status: "error",
      message: "Database connection failed",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
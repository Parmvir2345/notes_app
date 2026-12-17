import express from "express";
import cors from "cors";
import "dotenv/config";

// Create Express application
const app = express();

// Get port from environment configuration
const PORT = process.env.PORT || 5001;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL
  })
);

app.use(express.json());

// Test endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Notes backend is running!"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
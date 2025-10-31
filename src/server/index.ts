import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import path from "path";
import { initDatabase } from "./database/init.js";
import { authRouter } from "./routes/auth.js";
import { projectsRouter } from "./routes/projects.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { rateLimiter } from "./middleware/rateLimiter.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy - required when behind reverse proxy (nginx, CapRover, etc.)
app.set('trust proxy', 1);

// Initialize database
initDatabase();

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: false, // Allow inline scripts for simplicity
  })
);
app.use(rateLimiter);

// Body parsing
app.use(express.json());
app.use(cookieParser());

// API routes
app.use("/api/auth", authRouter);
app.use("/api/projects", projectsRouter);

// Serve static files from uploaded projects
app.use("/s", express.static(path.join(process.cwd(), "html", "s")));

// Serve frontend
app.use(express.static(path.join(process.cwd(), "dist", "public")));

// SPA fallback
app.get("*", (req, res) => {
  if (!req.path.startsWith("/api") && !req.path.startsWith("/s")) {
    res.sendFile(path.join(process.cwd(), "dist", "public", "index.html"));
  }
});

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

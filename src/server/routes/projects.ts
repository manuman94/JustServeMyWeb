import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { Readable } from "stream";
import unzipper from "unzipper";
import { authMiddleware } from "../middleware/auth.js";
import {
  getAllProjects,
  getProjectBySlug,
  createProject,
  deleteProject,
} from "../database/projects.js";
import { isValidSlug } from "../utils/slugValidator.js";

export const projectsRouter = Router();

// All routes require authentication
projectsRouter.use(authMiddleware);

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB max
  },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "application/zip" ||
      file.mimetype === "application/x-zip-compressed" ||
      file.originalname.endsWith(".zip")
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only ZIP files are allowed"));
    }
  },
});

// Get all projects
projectsRouter.get("/", (req, res) => {
  try {
    const projects = getAllProjects();
    res.json(projects);
  } catch (error) {
    console.error("Get projects error:", error);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Create new project
projectsRouter.post("/", upload.single("file"), async (req, res) => {
  try {
    const { slug } = req.body;
    const file = req.file;

    // Validate slug
    if (!slug) {
      res.status(400).json({ error: "Slug is required" });
      return;
    }

    if (!isValidSlug(slug)) {
      res.status(400).json({
        error:
          "Invalid slug. Use only lowercase letters, numbers, and hyphens. Cannot start/end with hyphen or contain consecutive hyphens.",
      });
      return;
    }

    // Check if slug already exists
    const existing = getProjectBySlug(slug);
    if (existing) {
      res
        .status(400)
        .json({ error: "A project with this slug already exists" });
      return;
    }

    // Validate file
    if (!file) {
      res.status(400).json({ error: "ZIP file is required" });
      return;
    }

    // Create project directory
    const projectPath = path.join(process.cwd(), "html", "s", slug);

    if (fs.existsSync(projectPath)) {
      res.status(400).json({ error: "Project directory already exists" });
      return;
    }

    fs.mkdirSync(projectPath, { recursive: true });

    // Extract ZIP file
    try {
      await new Promise<void>((resolve, reject) => {
        const bufferStream = Readable.from(file.buffer);

        bufferStream
          .pipe(unzipper.Extract({ path: projectPath }))
          .on("close", resolve)
          .on("error", reject);
      });
    } catch (error) {
      // Clean up on error
      if (fs.existsSync(projectPath)) {
        fs.rmSync(projectPath, { recursive: true, force: true });
      }
      console.error("ZIP extraction error:", error);
      throw new Error("Failed to extract ZIP file");
    }

    // Save to database
    const project = createProject(slug, file.originalname, file.size);

    res.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({
      error:
        error instanceof Error ? error.message : "Failed to create project",
    });
  }
});

// Delete project
projectsRouter.delete("/:slug", (req, res) => {
  try {
    const { slug } = req.params;

    const project = getProjectBySlug(slug);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    // Delete files
    const projectPath = path.join(process.cwd(), "html", "s", slug);
    if (fs.existsSync(projectPath)) {
      fs.rmSync(projectPath, { recursive: true, force: true });
    }

    // Delete from database
    deleteProject(slug);

    res.json({ success: true });
  } catch (error) {
    console.error("Delete project error:", error);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

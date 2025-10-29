import { Router } from "express";
import {
  hasMasterPassword,
  setMasterPassword,
  verifyMasterPassword,
} from "../database/masterPassword.js";
import { generateToken } from "../middleware/auth.js";

export const authRouter = Router();

// Check if setup is needed
authRouter.get("/status", (req, res) => {
  const needsSetup = !hasMasterPassword();
  res.json({ needsSetup });
});

// Setup master password (only works if not already set)
authRouter.post("/setup", (req, res) => {
  try {
    if (hasMasterPassword()) {
      res.status(400).json({ error: "Master password already set" });
      return;
    }

    const { password, confirmPassword } = req.body;

    if (!password || !confirmPassword) {
      res.status(400).json({ error: "Password and confirmation required" });
      return;
    }

    if (password !== confirmPassword) {
      res.status(400).json({ error: "Passwords do not match" });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({ error: "Password must be at least 8 characters" });
      return;
    }

    setMasterPassword(password);

    const token = generateToken();
    res.cookie("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Setup error:", error);
    res.status(500).json({ error: "Setup failed" });
  }
});

// Login
authRouter.post("/login", (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      res.status(400).json({ error: "Password required" });
      return;
    }

    if (!verifyMasterPassword(password)) {
      res.status(401).json({ error: "Invalid password" });
      return;
    }

    const token = generateToken();
    res.cookie("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    });

    res.json({ success: true });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// Logout
authRouter.post("/logout", (req, res) => {
  res.clearCookie("auth_token");
  res.json({ success: true });
});

// Verify token
authRouter.get("/verify", (req, res) => {
  const token = req.cookies.auth_token;

  if (!token) {
    res.json({ authenticated: false });
    return;
  }

  try {
    const jwt = require("jsonwebtoken");
    const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";
    jwt.verify(token, JWT_SECRET);
    res.json({ authenticated: true });
  } catch (error) {
    res.json({ authenticated: false });
  }
});

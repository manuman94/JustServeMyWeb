import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";
const JWT_EXPIRES_IN = "24h";

export interface AuthRequest extends Request {
  authenticated?: boolean;
}

export function generateToken(): string {
  return jwt.sign({ authenticated: true }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void {
  const token = req.cookies.auth_token;

  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    jwt.verify(token, JWT_SECRET);
    req.authenticated = true;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
}

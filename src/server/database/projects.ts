import { db } from "./init.js";

export interface Project {
  id: number;
  slug: string;
  filename: string;
  size: number;
  created_at: string;
}

export function getAllProjects(): Project[] {
  return db
    .prepare("SELECT * FROM projects ORDER BY created_at DESC")
    .all() as Project[];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return db.prepare("SELECT * FROM projects WHERE slug = ?").get(slug) as
    | Project
    | undefined;
}

export function createProject(
  slug: string,
  filename: string,
  size: number
): Project {
  const now = new Date().toISOString();

  const result = db
    .prepare(
      "INSERT INTO projects (slug, filename, size, created_at) VALUES (?, ?, ?, ?)"
    )
    .run(slug, filename, size, now);

  return {
    id: result.lastInsertRowid as number,
    slug,
    filename,
    size,
    created_at: now,
  };
}

export function deleteProject(slug: string): void {
  db.prepare("DELETE FROM projects WHERE slug = ?").run(slug);
}

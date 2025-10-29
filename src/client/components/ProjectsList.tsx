import { signal } from "@preact/signals";
import { deleteProject } from "../utils/api";
import type { Project } from "./Dashboard";

interface ProjectsListProps {
  projects: Project[];
  onProjectDeleted: () => void;
}

const deletingSlug = signal<string | null>(null);

export function ProjectsList({
  projects,
  onProjectDeleted,
}: ProjectsListProps) {
  const handleDelete = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete project "${slug}"?`)) {
      return;
    }

    deletingSlug.value = slug;
    try {
      await deleteProject(slug);
      onProjectDeleted();
    } catch (error) {
      alert("Failed to delete project");
      console.error("Delete error:", error);
    } finally {
      deletingSlug.value = null;
    }
  };

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString();
  };

  if (projects.length === 0) {
    return (
      <div class="empty-state">
        <h3>No projects yet</h3>
        <p>Click "New Project" to upload your first project</p>
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Slug</th>
          <th>URL</th>
          <th>Filename</th>
          <th>Size</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {projects.map((project) => (
          <tr key={project.id}>
            <td>
              <code>{project.slug}</code>
            </td>
            <td>
              <a
                href={`/s/${project.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                /s/{project.slug}
              </a>
            </td>
            <td>{project.filename}</td>
            <td class="size-badge">{formatSize(project.size)}</td>
            <td>{formatDate(project.created_at)}</td>
            <td>
              <button
                onClick={() => handleDelete(project.slug)}
                class="secondary"
                aria-busy={deletingSlug.value === project.slug}
                disabled={deletingSlug.value === project.slug}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

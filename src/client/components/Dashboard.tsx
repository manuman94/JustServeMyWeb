import { useEffect } from "preact/hooks";
import { signal } from "@preact/signals";
import { getProjects, logout } from "../utils/api";
import { ProjectsList } from "./ProjectsList";
import { NewProjectForm } from "./NewProjectForm";

export interface Project {
  id: number;
  slug: string;
  filename: string;
  size: number;
  created_at: string;
}

const projects = signal<Project[]>([]);
const loading = signal(true);
const showNewProjectForm = signal(false);

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    loading.value = true;
    try {
      projects.value = await getProjects();
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      loading.value = false;
    }
  }

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  const handleNewProject = () => {
    showNewProjectForm.value = true;
  };

  const handleProjectCreated = () => {
    showNewProjectForm.value = false;
    loadProjects();
  };

  const handleCancel = () => {
    showNewProjectForm.value = false;
  };

  const handleProjectDeleted = () => {
    loadProjects();
  };

  if (showNewProjectForm.value) {
    return (
      <NewProjectForm
        onSuccess={handleProjectCreated}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <main class="container">
      <header>
        <hgroup>
          <h1>JustServeMyWeb</h1>
          <p>Manage your hosted projects</p>
        </hgroup>
        <div class="actions">
          <button onClick={handleNewProject}>New Project</button>
          <button onClick={handleLogout} class="secondary">
            Logout
          </button>
        </div>
      </header>

      {loading.value ? (
        <article aria-busy="true">Loading projects...</article>
      ) : (
        <ProjectsList
          projects={projects.value}
          onProjectDeleted={handleProjectDeleted}
        />
      )}
    </main>
  );
}

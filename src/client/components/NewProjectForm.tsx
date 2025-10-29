import { signal } from "@preact/signals";
import { createProject } from "../utils/api";

const slug = signal("");
const file = signal<File | null>(null);
const error = signal("");
const uploading = signal(false);

interface NewProjectFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export function NewProjectForm({ onSuccess, onCancel }: NewProjectFormProps) {
  const handleFileChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      file.value = input.files[0];
      error.value = "";
    }
  };

  const handleSlugInput = (e: Event) => {
    const input = e.target as HTMLInputElement;
    let value = input.value.toLowerCase();

    // Auto-sanitize: remove invalid characters
    value = value.replace(/[^a-z0-9-]/g, "");

    slug.value = value;
  };

  const validateSlug = (value: string): boolean => {
    if (!value || value.length === 0 || value.length > 63) {
      error.value = "Slug must be between 1 and 63 characters";
      return false;
    }

    if (!/^[a-z0-9-]+$/.test(value)) {
      error.value =
        "Slug can only contain lowercase letters, numbers, and hyphens";
      return false;
    }

    if (value.startsWith("-") || value.endsWith("-")) {
      error.value = "Slug cannot start or end with a hyphen";
      return false;
    }

    if (value.includes("--")) {
      error.value = "Slug cannot contain consecutive hyphens";
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    error.value = "";

    if (!validateSlug(slug.value)) {
      return;
    }

    if (!file.value) {
      error.value = "Please select a ZIP file";
      return;
    }

    if (!file.value.name.endsWith(".zip")) {
      error.value = "Only ZIP files are allowed";
      return;
    }

    uploading.value = true;

    try {
      await createProject(slug.value, file.value);
      slug.value = "";
      file.value = null;
      onSuccess();
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : "Failed to create project";
    } finally {
      uploading.value = false;
    }
  };

  return (
    <main class="container">
      <article>
        <header>
          <h2>New Project</h2>
          <p>Upload a ZIP file to create a new hosted project</p>
        </header>
        <form onSubmit={handleSubmit}>
          <label>
            Slug (URL identifier)
            <input
              type="text"
              value={slug.value}
              onInput={handleSlugInput}
              placeholder="my-project"
              required
              disabled={uploading.value}
              pattern="[a-z0-9-]+"
              minLength={1}
              maxLength={63}
            />
            <small>
              Your project will be available at:{" "}
              <code>/s/{slug.value || "your-slug"}</code>
              <br />
              Only lowercase letters, numbers, and hyphens allowed
            </small>
          </label>

          <label>
            ZIP File
            <div class="file-input-wrapper">
              <label class="file-input-label" for="file-input">
                {file.value ? "Change File" : "Choose ZIP File"}
              </label>
              <input
                id="file-input"
                type="file"
                accept=".zip,application/zip"
                onChange={handleFileChange}
                required
                disabled={uploading.value}
              />
            </div>
            {file.value && (
              <div class="file-name">
                Selected: <strong>{file.value.name}</strong> (
                {(file.value.size / (1024 * 1024)).toFixed(2)} MB)
              </div>
            )}
          </label>

          {error.value && <div class="error">{error.value}</div>}

          <div class="actions">
            <button
              type="button"
              onClick={onCancel}
              class="secondary"
              disabled={uploading.value}
            >
              Cancel
            </button>
            <button
              type="submit"
              aria-busy={uploading.value}
              disabled={uploading.value}
            >
              {uploading.value ? "Uploading..." : "Create Project"}
            </button>
          </div>
        </form>
      </article>
    </main>
  );
}

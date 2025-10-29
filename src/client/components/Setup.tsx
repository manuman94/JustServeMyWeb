import { signal } from "@preact/signals";
import { setupMasterPassword } from "../utils/api";

const password = signal("");
const confirmPassword = signal("");
const error = signal("");
const loading = signal(false);

interface SetupProps {
  onComplete: () => void;
}

export function Setup({ onComplete }: SetupProps) {
  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    error.value = "";

    if (password.value.length < 8) {
      error.value = "Password must be at least 8 characters";
      return;
    }

    if (password.value !== confirmPassword.value) {
      error.value = "Passwords do not match";
      return;
    }

    loading.value = true;

    try {
      await setupMasterPassword(password.value, confirmPassword.value);
      onComplete();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Setup failed";
    } finally {
      loading.value = false;
    }
  };

  return (
    <main class="container">
      <article>
        <header>
          <h1>Welcome to JustServeMyWeb</h1>
          <p>Set up your master password to get started</p>
        </header>
        <form onSubmit={handleSubmit}>
          <label>
            Master Password
            <input
              type="password"
              value={password.value}
              onInput={(e) =>
                (password.value = (e.target as HTMLInputElement).value)
              }
              placeholder="Enter master password"
              required
              disabled={loading.value}
              minLength={8}
            />
          </label>

          <label>
            Confirm Password
            <input
              type="password"
              value={confirmPassword.value}
              onInput={(e) =>
                (confirmPassword.value = (e.target as HTMLInputElement).value)
              }
              placeholder="Confirm master password"
              required
              disabled={loading.value}
              minLength={8}
            />
          </label>

          {error.value && <div class="error">{error.value}</div>}

          <button
            type="submit"
            aria-busy={loading.value}
            disabled={loading.value}
          >
            Set Master Password
          </button>
        </form>
      </article>
    </main>
  );
}

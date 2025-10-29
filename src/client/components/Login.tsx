import { signal } from "@preact/signals";
import { login } from "../utils/api";

const password = signal("");
const error = signal("");
const loading = signal(false);

interface LoginProps {
  onSuccess: () => void;
}

export function Login({ onSuccess }: LoginProps) {
  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    error.value = "";
    loading.value = true;

    try {
      await login(password.value);
      password.value = "";
      onSuccess();
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Login failed";
    } finally {
      loading.value = false;
    }
  };

  return (
    <main class="container">
      <article style={{ maxWidth: "500px", margin: "0 auto" }}>
        <header>
          <h1>JustServeMyWeb</h1>
          <p>Enter your master password to continue</p>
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
            />
          </label>

          {error.value && <div class="error">{error.value}</div>}

          <button
            type="submit"
            aria-busy={loading.value}
            disabled={loading.value}
          >
            Login
          </button>
        </form>
      </article>
    </main>
  );
}

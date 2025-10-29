import { useEffect } from "preact/hooks";
import { signal } from "@preact/signals";
import { checkAuthStatus } from "../utils/api";
import { Setup } from "./Setup";
import { Login } from "./Login";
import { Dashboard } from "./Dashboard";

type AppState = "loading" | "setup" | "login" | "authenticated";

const appState = signal<AppState>("loading");

export function App() {
  useEffect(() => {
    initializeApp();
  }, []);

  async function initializeApp() {
    try {
      const status = await checkAuthStatus();

      if (status.needsSetup) {
        appState.value = "setup";
      } else if (status.authenticated) {
        appState.value = "authenticated";
      } else {
        appState.value = "login";
      }
    } catch (error) {
      console.error("Failed to check auth status:", error);
      appState.value = "login";
    }
  }

  const handleSetupComplete = () => {
    appState.value = "authenticated";
  };

  const handleLoginSuccess = () => {
    appState.value = "authenticated";
  };

  const handleLogout = () => {
    appState.value = "login";
  };

  if (appState.value === "loading") {
    return (
      <main class="container">
        <article aria-busy="true">Loading...</article>
      </main>
    );
  }

  if (appState.value === "setup") {
    return <Setup onComplete={handleSetupComplete} />;
  }

  if (appState.value === "login") {
    return <Login onSuccess={handleLoginSuccess} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}

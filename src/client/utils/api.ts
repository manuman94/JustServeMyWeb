const API_BASE = "/api";

class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    const data = await response
      .json()
      .catch(() => ({ error: "Request failed" }));
    throw new ApiError(data.error || `HTTP ${response.status}`);
  }
  return response.json();
}

export async function checkAuthStatus(): Promise<{
  needsSetup?: boolean;
  authenticated?: boolean;
}> {
  const [statusResponse, verifyResponse] = await Promise.all([
    fetch(`${API_BASE}/auth/status`),
    fetch(`${API_BASE}/auth/verify`),
  ]);

  const status = await statusResponse.json();
  const verify = await verifyResponse.json();

  return {
    needsSetup: status.needsSetup,
    authenticated: verify.authenticated,
  };
}

export async function setupMasterPassword(
  password: string,
  confirmPassword: string
): Promise<void> {
  const response = await fetch(`${API_BASE}/auth/setup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password, confirmPassword }),
  });

  await handleResponse(response);
}

export async function login(password: string): Promise<void> {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });

  await handleResponse(response);
}

export async function logout(): Promise<void> {
  const response = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
  });

  await handleResponse(response);
}

export async function getProjects() {
  const response = await fetch(`${API_BASE}/projects`);
  return handleResponse(response);
}

export async function createProject(slug: string, file: File) {
  const formData = new FormData();
  formData.append("slug", slug);
  formData.append("file", file);

  const response = await fetch(`${API_BASE}/projects`, {
    method: "POST",
    body: formData,
  });

  return handleResponse(response);
}

export async function deleteProject(slug: string): Promise<void> {
  const response = await fetch(`${API_BASE}/projects/${slug}`, {
    method: "DELETE",
  });

  await handleResponse(response);
}

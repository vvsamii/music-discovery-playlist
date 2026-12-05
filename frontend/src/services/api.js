const BASE = import.meta.env.VITE_API_BASE || "/api";
let csrfToken = "";

async function getCsrfToken() {
    const response = await fetch(`${BASE}/csrf`, { 
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Could not refresh secuirty token. Please reload the page.");
    }

  
    const data = await response.json();
    csrfToken = data.csrfToken || "";
 
    if (!csrfToken) {
      throw new Error("Security token is missing. Please reload the page.");
  }
}

export async function api(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const isUnsafe = !["GET", "HEAD", "OPTIONS"].includes(method);

  if (isUnsafe) await getCsrfToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (isUnsafe && csrfToken) headers["X-CSRFToken"] = csrfToken;

  const response = await fetch(`${BASE}${path}`, {
    ...options,
    method,
    headers,
    credentials: "include",
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = Array.isArray(data.detail)
      ? data.detail.join(" ")
      : data.detail || `Request failed (${response.status})`;
    throw new Error(detail);
  }
  return data;
}

export function request(path, method = "GET", body) {
  return api(path, {
    method,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}

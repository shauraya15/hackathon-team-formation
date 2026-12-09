export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const defaultApiBaseUrl = import.meta.env.PROD
  ? "https://form-factor-api.onrender.com/api"
  : "/api";
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || defaultApiBaseUrl).replace(/\/$/, "");

export function getToken() {
  return localStorage.getItem("formfactorApiToken");
}

export function getAccount() {
  try {
    return JSON.parse(localStorage.getItem("formfactorApiAccount")) || null;
  } catch {
    return null;
  }
}

export function setSession(token, account) {
  localStorage.setItem("formfactorApiToken", token);
  localStorage.setItem("formfactorApiAccount", JSON.stringify(account));
}

export function clearSession() {
  localStorage.removeItem("formfactorApiToken");
  localStorage.removeItem("formfactorApiAccount");
}

export async function apiRequest(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...options.headers };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  let data;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new ApiError(data.error || `Request failed with status ${response.status}.`, response.status);
  }
  return data;
}

export function apiGet(path) {
  return apiRequest(path);
}

export function apiPost(path, body) {
  return apiRequest(path, { method: "POST", body: JSON.stringify(body) });
}

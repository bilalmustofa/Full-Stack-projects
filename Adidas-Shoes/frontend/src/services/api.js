/**
 * Axios API Client
 *
 * Pre-configured Axios instance targeting the backend `/api` gateway,
 * with automatic JWT Bearer token attachment and 401 session cleanup.
 */
import axios from "axios";

export const TOKEN_KEY = "token";
export const USER_KEY = "user";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";

// Auth endpoints where a 401 indicates invalid credentials/input rather than an expired session
const NON_SESSION_401_PATHS = new Set([
  "/auth/login",
  "/auth/register",
  "/auth/google",
  "/auth/verify-email-otp",
  "/auth/resend-email-otp",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/change-password",
]);

const getRequestPath = (url = "") => {
  const path = url.split("?")[0];
  return path.startsWith("/") ? path : `/${path}`;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Automatically attach the JWT Bearer token from localStorage to outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Clear stored session when a protected request fails with 401 (expired/invalid JWT)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestPath = getRequestPath(error.config?.url);

    if (status === 401 && !NON_SESSION_401_PATHS.has(requestPath)) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      window.dispatchEvent(new Event("auth:unauthorized"));
    }

    return Promise.reject(error);
  }
);

/**
 * Extract a user-friendly error message from an Axios error response.
 * Supports both `{ message }` (controllers/middleware) and `{ msg }` (errorHandler).
 */
export const getApiErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again."
) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.msg ||
    (error?.code === "ECONNABORTED"
      ? "Request timed out. Please check your connection and try again."
      : null) ||
    fallback
  );
};

export default api;

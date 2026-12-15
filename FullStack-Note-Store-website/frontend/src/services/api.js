/**
 * Axios API Client
 *
 * Pre-configured Axios instance targeting the backend `/api` gateway,
 * with automatic JWT Bearer token attachment and 401 session cleanup.
 */
import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:4000/api";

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
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle expired/invalid tokens on protected endpoints
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const requestUrl = error.config?.url || "";

        // Clear stored session when a protected request fails with 401
        if (
            status === 401 &&
            !requestUrl.includes("/auth/login") &&
            !requestUrl.includes("/auth/register")
        ) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.dispatchEvent(new Event("auth:unauthorized"));
        }

        return Promise.reject(error);
    }
);

export default api;

/**
 * Axios API Client
 *
 * Pre-configured Axios instance targeting the backend `/api` gateway,
 * with automatic JWT Bearer token attachment on outgoing requests.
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

export default api;

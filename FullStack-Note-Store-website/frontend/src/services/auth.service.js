/**
 * Authentication API Service
 *
 * Wraps backend `/api/auth` endpoints for registration, login, logout, and password reset.
 */
import api from "./api";

/**
 * Registers a new user account (`POST /api/auth/register`).
 *
 * @param {{ email: string, password: string }} payload
 * @returns {Promise<{ success: boolean, message: string, user: object }>}
 */
export const registerUser = async ({ email, password }) => {
    const { data } = await api.post("/auth/register", { email, password });
    return data;
};

/**
 * Authenticates a user and returns profile + JWT (`POST /api/auth/login`).
 *
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ success: boolean, message: string, user: object, token: string }>}
 */
export const loginUser = async ({ email, password }) => {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
};

/**
 * Logs out the authenticated user (`POST /api/auth/logout`).
 *
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const logoutUser = async () => {
    const { data } = await api.post("/auth/logout");
    return data;
};

/**
 * Resets a user's password (`POST /api/auth/passwordReset`).
 *
 * @param {{ email: string, newPassword: string }} payload
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const resetPassword = async ({ email, newPassword }) => {
    const { data } = await api.post("/auth/passwordReset", {
        email,
        newPassword,
    });
    return data;
};

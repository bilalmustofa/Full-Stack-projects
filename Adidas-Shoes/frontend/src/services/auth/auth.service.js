/**
 * Authentication API Service
 *
 * Wraps backend `/api/auth` endpoints.
 */
import api from "../api.js";

/**
 * Registers a new local user account and sends a verification OTP (`POST /api/auth/register`).
 *
 * @param {{ first_name: string, last_name: string, email: string, password: string }} payload
 * @returns {Promise<{ success: boolean, message: string, user: object }>}
 */
export const registerUser = async ({ first_name, last_name, email, password }) => {
  const { data } = await api.post("/auth/register", {
    first_name,
    last_name,
    email,
    password,
  });
  return data;
};

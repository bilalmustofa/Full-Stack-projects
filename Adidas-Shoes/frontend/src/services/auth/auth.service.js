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

/**
 * Verifies a user's email address using a 6-digit OTP (`POST /api/auth/verify-email-otp`).
 *
 * @param {{ email: string, otp: string }} payload
 * @returns {Promise<{ success: boolean, message: string, user: object }>}
 */
export const verifyEmailOtp = async ({ email, otp }) => {
  const { data } = await api.post("/auth/verify-email-otp", { email, otp });
  return data;
};

/**
 * Resends a new email verification OTP (`POST /api/auth/resend-email-otp`).
 *
 * @param {{ email: string }} payload
 * @returns {Promise<{ success: boolean, message: string, user: object }>}
 */
export const resendEmailOtp = async ({ email }) => {
  const { data } = await api.post("/auth/resend-email-otp", { email });
  return data;
};

import express from 'express';
import {
  registerController,
  verifyEmailOtpController,
  resendEmailOtpController,
  loginController,
  googleLoginController ,
  linkGoogleAccountController,
  setPasswordController,
  getMeController,
  forgotPasswordController,
  resetPasswordController,
  changePasswordController,
  logoutController
} from '../controller/auth.controller.js';
import {
  registerValidation,
  verifyEmailOtpValidation,
  resendEmailOtpValidation,
  loginValidation,
  googleAuthValidation,
  setPasswordValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  changePasswordValidation,
} from '../validation/auth.validation.js';

import { authenticateUser } from "../../../middleware/authentication.js"

const authRouter = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authRouter.post('/register', registerValidation, registerController);

/**
 * @route   POST /api/auth/verify-email-otp
 * @desc    Verify user email address using a one-time password (OTP)
 * @access  Public
 */
authRouter.post("/verify-email-otp", verifyEmailOtpValidation, verifyEmailOtpController);

/**
 * @route   POST /api/auth/resend-email-otp
 * @desc    Resend email verification OTP
 * @access  Public
 */
authRouter.post("/resend-email-otp", resendEmailOtpValidation, resendEmailOtpController);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user credentials and issue access/session tokens
 * @access  Public
 */
authRouter.post("/login", loginValidation, loginController);

/**
 * @route   POST /api/auth/google
 * @desc    Authenticate or register user via Google OAuth
 * @access  Public
 */
authRouter.post("/google", googleAuthValidation, googleLoginController);

/**
 * @route   POST /api/auth/google/link
 * @desc    Link a Google OAuth account to the currently authenticated user
 * @access  Private (requires authenticateUser middleware)
 */
authRouter.post("/google/link", authenticateUser, googleAuthValidation, linkGoogleAccountController);

/**
 * @route   POST /api/auth/set-password
 * @desc    Set a local password for an authenticated Google-only user
 * @access  Private (requires authenticateUser middleware)
 */
authRouter.post("/set-password", authenticateUser, setPasswordValidation, setPasswordController);

/**
 * @route   GET /api/auth/me
 * @desc    Get the currently authenticated user's profile
 * @access  Private (requires authenticateUser middleware)
 */
authRouter.get("/me", authenticateUser, getMeController);

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Send a password reset OTP to the user's email
 * @access  Public
 */
authRouter.post("/forgot-password", forgotPasswordValidation, forgotPasswordController);

/**
 * @route   POST /api/auth/reset-password
 * @desc    Verify a password reset OTP and set a new password
 * @access  Public
 */
authRouter.post("/reset-password", resetPasswordValidation, resetPasswordController);

/**
 * @route   POST /api/auth/change-password
 * @desc    Change password for an authenticated user who already has a local password
 * @access  Private (requires authenticateUser middleware)
 */
authRouter.post("/change-password", authenticateUser, changePasswordValidation, changePasswordController);

/**
 * @route   POST /api/auth/logout
 * @desc    Log out the currently authenticated user (stateless JWT)
 * @access  Private (requires authenticateUser middleware)
 */
authRouter.post("/logout", authenticateUser, logoutController);

export default authRouter;

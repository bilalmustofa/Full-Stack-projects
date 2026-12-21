/**
 * ForgotPassword Page
 *
 * Allows users to reset their account password via `/api/auth/passwordReset`
 * (minimum 8 characters matching backend `passwordResetController`).
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { resetPassword } from "../../services/auth.service";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates password reset inputs.
 *
 * @param {{ email: string, newPassword: string, confirmPassword: string }} values
 * @returns {{ email?: string, newPassword?: string, confirmPassword?: string }}
 */
const validateResetForm = ({ email, newPassword, confirmPassword }) => {
    const validationErrors = {};

    if (!email.trim()) {
        validationErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        validationErrors.email = "Please enter a valid email address.";
    }

    if (!newPassword) {
        validationErrors.newPassword = "New password is required.";
    } else if (newPassword.length < 8) {
        validationErrors.newPassword =
            "New password must be at least 8 characters long.";
    }

    if (newPassword !== confirmPassword) {
        validationErrors.confirmPassword = "Passwords do not match.";
    }

    return validationErrors;
};

/**
 * Renders the password reset page.
 *
 * @returns {import('react').JSX.Element}
 */
const ForgotPassword = () => {
    const [formData, setFormData] = useState({
        email: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errors[name] || errors.general) {
            setErrors((prev) => ({
                ...prev,
                [name]: undefined,
                general: undefined,
            }));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSuccessMessage("");

        const validationErrors = validateResetForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            const data = await resetPassword({
                email: formData.email.trim().toLowerCase(),
                newPassword: formData.newPassword,
            });

            if (!data?.success) {
                setErrors({
                    general: data?.message || "Could not reset password.",
                });
                return;
            }

            setSuccessMessage(
                data.message || "Password has been reset successfully."
            );
            setFormData({ email: "", newPassword: "", confirmPassword: "" });
        } catch (error) {
            const message =
                error.response?.data?.message ||
                (error.request
                    ? "Unable to reach the server. Please try again later."
                    : "An unexpected error occurred.");

            setErrors({ general: message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8 sm:py-10">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-lg">
                {/* Back to Home */}
                <div className="mb-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <FaArrowLeft size={13} aria-hidden="true" />
                        <span>Back to Home</span>
                    </Link>
                </div>

                {/* Brand Logo & Heading */}
                <div className="mb-6 sm:mb-8 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Reset <span className="text-blue-600">Password</span>
                    </h1>
                    <p className="mt-2 text-sm sm:text-base text-gray-500">
                        Enter your account email and choose a new password.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    {errors.general && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {errors.general}
                        </div>
                    )}

                    {successMessage && (
                        <div
                            role="status"
                            className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                        >
                            {successMessage}
                        </div>
                    )}

                    <Input
                        label="Email Address"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        error={errors.email}
                        disabled={loading}
                        required
                    />

                    <Input
                        label="New Password"
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                        error={errors.newPassword}
                        disabled={loading}
                        required
                    />

                    <Input
                        label="Confirm New Password"
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter new password"
                        autoComplete="new-password"
                        error={errors.confirmPassword}
                        disabled={loading}
                        required
                    />

                    <Button
                        type="submit"
                        loading={loading}
                        loadingText="Updating password..."
                        className="w-full"
                    >
                        Reset Password
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Remember your password?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-blue-600 hover:text-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Back to Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;

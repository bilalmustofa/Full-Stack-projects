/**
 * Login Page
 *
 * Renders the user sign-in view, manages form state and client-side validation,
 * authenticates credentials via Axios against `/api/auth/login`, and redirects to the dashboard.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../../components/auth/AuthForm.jsx";
import api from "../../services/api.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates login fields and returns an errors map.
 *
 * @param {{ email: string, password: string }} values
 * @returns {{ email?: string, password?: string }}
 */
const validateLoginForm = ({ email, password }) => {
    const validationErrors = {};

    if (!email.trim()) {
        validationErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        validationErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
        validationErrors.password = "Password is required.";
    }

    return validationErrors;
};

/**
 * Login page component.
 *
 * @param {object} props
 * @param {(authData: { user: object, token: string }) => void} [props.onLoginSuccess] - Optional callback to update app/auth state
 * @returns {import('react').JSX.Element}
 */
const Login = ({ onLoginSuccess }) => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear the field error and server error banner as the user edits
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

        const validationErrors = validateLoginForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            const { data } = await api.post("/auth/login", {
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            });

            if (!data?.success) {
                setErrors({
                    general: data?.message || "Invalid email or password.",
                });
                return;
            }

            // Persist JWT token and user info for authenticated requests
            if (data.token) {
                localStorage.setItem("token", data.token);
            }
            if (data.user) {
                localStorage.setItem("user", JSON.stringify(data.user));
            }

            onLoginSuccess?.({ user: data.user, token: data.token });
            navigate("/dashboard");
        } catch (error) {
            // Axios throws on non-2xx responses; prefer the backend message when present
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
                {/* Brand Logo & Heading */}
                <div className="mb-6 sm:mb-8 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Note<span className="text-blue-600">Store</span>
                    </h1>

                    <p className="mt-2 text-sm sm:text-base text-gray-500">
                        Welcome back! Please login to your account.
                    </p>
                </div>

                {/* Login Form */}
                <AuthForm
                    mode="login"
                    formData={formData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    loading={loading}
                    errors={errors}
                />

                {/* Forgot Password */}
                <div className="mt-4 text-right">
                    <Link
                        to="/forgot-password"
                        className="text-sm font-medium text-blue-600 hover:text-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Forgot password?
                    </Link>
                </div>

                {/* Register Link */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don&apos;t have an account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-blue-600 hover:text-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;

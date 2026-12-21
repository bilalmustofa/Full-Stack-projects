/**
 * Login Page
 *
 * Renders the sign-in view, validates credentials, authenticates via `/api/auth/login`,
 * updates AuthContext, and navigates to the dashboard.
 */
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import AuthForm from "../../components/auth/AuthForm";
import { useAuth } from "../../hooks/useAuth";
import { loginUser } from "../../services/auth.service";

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
 * Renders the user login page.
 *
 * @returns {import('react').JSX.Element}
 */
const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const justRegistered = Boolean(location.state?.registered);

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
            const data = await loginUser({
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            });

            if (!data?.success || !data?.token) {
                setErrors({
                    general: data?.message || "Invalid email or password.",
                });
                return;
            }

            login({ user: data.user, token: data.token });
            navigate("/dashboard", { replace: true });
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
                    <Link
                        to="/"
                        className="inline-block text-2xl sm:text-3xl font-bold text-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Note<span className="text-blue-600">Store</span>
                    </Link>

                    <p className="mt-2 text-sm sm:text-base text-gray-500">
                        Welcome back! Please login to your account.
                    </p>
                </div>

                {/* Registration Success Banner */}
                {justRegistered && (
                    <div
                        role="status"
                        className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                    >
                        Account created successfully! Please sign in.
                    </div>
                )}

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

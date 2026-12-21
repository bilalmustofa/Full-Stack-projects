/**
 * Register Page
 *
 * Renders the account creation view, enforces email and password validation
 * (minimum 6 characters matching backend `registerController`), and redirects to login.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import AuthForm from "../../components/auth/AuthForm";
import { registerUser } from "../../services/auth.service";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates registration fields and returns an errors map.
 *
 * @param {{ email: string, password: string, confirmPassword: string }} values
 * @returns {{ email?: string, password?: string, confirmPassword?: string }}
 */
const validateRegisterForm = ({ email, password, confirmPassword }) => {
    const validationErrors = {};

    if (!email.trim()) {
        validationErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
        validationErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
        validationErrors.password = "Password is required.";
    } else if (password.length < 6) {
        validationErrors.password =
            "Password must be at least 6 characters long.";
    }

    if (password !== confirmPassword) {
        validationErrors.confirmPassword = "Passwords do not match.";
    }

    return validationErrors;
};

/**
 * Renders the user registration page.
 *
 * @returns {import('react').JSX.Element}
 */
const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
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

        const validationErrors = validateRegisterForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            const data = await registerUser({
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            });

            if (!data?.success) {
                setErrors({
                    general: data?.message || "Unable to create account.",
                });
                return;
            }

            navigate("/login", {
                replace: true,
                state: { registered: true },
            });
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
                        Create your account to start saving personal notes.
                    </p>
                </div>

                <AuthForm
                    mode="register"
                    formData={formData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    loading={loading}
                    errors={errors}
                />

                {/* Login Link */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-blue-600 hover:text-blue-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

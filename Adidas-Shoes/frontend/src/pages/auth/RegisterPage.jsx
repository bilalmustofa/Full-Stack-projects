import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdEmail, MdLock, MdPerson } from "react-icons/md";
import { FiChevronRight, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import AuthLayout from "../../components/auth/AuthLayout.jsx";
import AuthInput from "../../components/auth/AuthInput.jsx";
import { registerUser } from "../../services/auth/auth.service.js";
import { getApiErrorMessage } from "../../services/api.js";

const NAME_PATTERN = /^[a-zA-Z\s'-]{2,50}$/;
const STRONG_PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (error) setError("");

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const firstName = formData.first_name.trim();
    const lastName = formData.last_name.trim();

    if (!NAME_PATTERN.test(firstName) || !NAME_PATTERN.test(lastName)) {
      setError(
        "First and last names must be 2-50 characters and contain only letters, spaces, hyphens, or apostrophes."
      );
      return;
    }

    if (!STRONG_PASSWORD_PATTERN.test(formData.password)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character."
      );
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        first_name: firstName,
        last_name: lastName,
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      const data = await registerUser(payload);

      navigate("/verify-email", {
        state: {
          email: data?.user?.email || payload.email,
          message: data?.message,
        },
      });
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Unable to create your account. Please try again.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleRegister = () => {
    // TODO: Connect Google OAuth flow (POST /api/auth/google)
    console.log("Continue with Google clicked");
  };

  return (
    <AuthLayout compact>
      {/* Heading */}
      <div className="mb-2.5 text-center xl:mb-3.5">
        <h2 className="text-[22px] font-extrabold tracking-tight text-[#0D1321] xl:text-[26px]">
          Create Your Account
        </h2>
        <p className="mt-0.5 text-[13px] text-[#4B5563] xl:text-[13.5px]">
          Join NOOR and start your journey with style.
        </p>
      </div>

      {/* Validation / API Error Banner */}
      {error && (
        <div
          role="alert"
          className="mb-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </div>
      )}

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-2 xl:space-y-2.5">
        {/* First & Last Name */}
        <div className="grid grid-cols-2 gap-2.5">
          <AuthInput
            compact
            type="text"
            name="first_name"
            placeholder="First Name"
            value={formData.first_name}
            onChange={handleChange}
            leftIcon={<MdPerson className="h-4.5 w-4.5" />}
            autoComplete="given-name"
          />

          <AuthInput
            compact
            type="text"
            name="last_name"
            placeholder="Last Name"
            value={formData.last_name}
            onChange={handleChange}
            leftIcon={<MdPerson className="h-4.5 w-4.5" />}
            autoComplete="family-name"
          />
        </div>

        {/* Email */}
        <AuthInput
          compact
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          leftIcon={<MdEmail className="h-4.5 w-4.5" />}
          autoComplete="email"
        />

        {/* Password */}
        <AuthInput
          compact
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          leftIcon={<MdLock className="h-4.5 w-4.5" />}
          autoComplete="new-password"
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-gray-100 hover:text-[#C89228]"
            >
              {showPassword ? (
                <FiEye className="h-4.25 w-4.25" />
              ) : (
                <FiEyeOff className="h-4.25 w-4.25" />
              )}
            </button>
          }
        />

        {/* Confirm Password */}
        <AuthInput
          compact
          type={showConfirmPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          leftIcon={<MdLock className="h-4.5 w-4.5" />}
          autoComplete="new-password"
          rightElement={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-gray-100 hover:text-[#C89228]"
            >
              {showConfirmPassword ? (
                <FiEye className="h-4.25 w-4.25" />
              ) : (
                <FiEyeOff className="h-4.25 w-4.25" />
              )}
            </button>
          }
        />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-0.5 flex h-10.5 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-[15px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 xl:h-11.5 xl:text-[15.5px]"
        >
          <span>{isSubmitting ? "Creating Account..." : "Register"}</span>
          {!isSubmitting && (
            <FiChevronRight className="h-5 w-5 stroke-[2.6]" />
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="my-2.5 flex items-center gap-3.5 xl:my-3">
        <div className="h-px flex-1 bg-[#E5E7EB]" />
        <span className="text-xs font-medium text-[#6B7280]">or</span>
        <div className="h-px flex-1 bg-[#E5E7EB]" />
      </div>

      {/* Google Sign-Up Button */}
      <button
        type="button"
        onClick={handleGoogleRegister}
        className="flex h-10 w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#D6DAE1] bg-white px-5 text-[13.5px] font-semibold text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all hover:border-[#C2C8D2] hover:bg-[#F9FAFB] active:scale-[0.99] xl:h-11 xl:text-sm"
      >
        <FcGoogle className="h-5 w-5 shrink-0" />
        <span>Continue with Google</span>
      </button>

      {/* Login Link */}
      <p className="mt-2.5 text-center text-[13px] text-[#374151] xl:mt-3.5 xl:text-[13.5px]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-bold text-[#C89228] transition-colors hover:text-[#A77014]"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
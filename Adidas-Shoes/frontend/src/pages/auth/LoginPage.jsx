import { useState } from "react";
import { Link } from "react-router-dom";
import { MdEmail, MdLock } from "react-icons/md";
import { FiChevronRight, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import AuthLayout from "../../components/auth/AuthLayout.jsx";
import AuthInput from "../../components/auth/AuthInput.jsx";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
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
    setIsSubmitting(true);

    try {
      // TODO: Connect POST /api/auth/login here
      console.log(formData);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.msg ||
          "Unable to sign in. Please check your credentials and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    // TODO: Connect Google OAuth flow (POST /api/auth/google)
    console.log("Continue with Google clicked");
  };

  return (
    <AuthLayout>
      {/* Heading */}
      <div className="mb-4 text-center xl:mb-5">
        <h2 className="text-[25px] font-extrabold tracking-tight text-[#0D1321] xl:text-[28px]">
          Welcome Back!
        </h2>
        <p className="mt-1 text-[13.5px] text-[#4B5563] xl:text-[14px]">
          Sign in to your account to continue shopping.
        </p>
      </div>

      {/* Form Error Banner */}
      {error && (
        <div
          role="alert"
          className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600"
        >
          {error}
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <AuthInput
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          leftIcon={<MdEmail className="h-5 w-5" />}
          autoComplete="email"
        />

        <AuthInput
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          leftIcon={<MdLock className="h-5 w-5" />}
          autoComplete="current-password"
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-gray-100 hover:text-[#C89228] cursor-pointer"
            >
              {showPassword ? (
                <FiEye className="h-4.5 w-4.5" />
              ) : (
                <FiEyeOff className="h-4.5 w-4.5" />
              )}
            </button>
          }
        />

        {/* Forgot Password */}
        <div className="flex items-center justify-end pt-0.5 text-[13.5px]">
          <Link
            to="/forgot-password"
            className="font-semibold text-[#C89228] transition-colors hover:text-[#A77014]"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span>{isSubmitting ? "Signing In..." : "Login"}</span>
          {!isSubmitting && (
            <FiChevronRight className="h-5 w-5 stroke-[2.6]" />
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="my-3.5 flex items-center gap-3.5 xl:my-4">
        <div className="h-px flex-1 bg-[#E5E7EB]" />
        <span className="text-[13px] font-medium text-[#6B7280]">or</span>
        <div className="h-px flex-1 bg-[#E5E7EB]" />
      </div>

      {/* Social Sign-In Buttons */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex h-11 w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#D6DAE1] bg-white px-5 text-[14px] font-semibold text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all hover:border-[#C2C8D2] hover:bg-[#F9FAFB] active:scale-[0.99] xl:h-11.5"
        >
          <FcGoogle className="h-5 w-5 shrink-0" />
          <span>Continue with Google</span>
        </button>
      </div>

      {/* Sign Up Link */}
      <p className="mt-4 text-center text-[13.5px] text-[#374151] xl:mt-5 xl:text-[14px]">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-bold text-[#C89228] transition-colors hover:text-[#A77014]"
        >
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;

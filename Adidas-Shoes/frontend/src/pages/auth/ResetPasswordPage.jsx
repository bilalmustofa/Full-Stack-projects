import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { MdCheckCircle, MdEmail, MdLock, MdLockReset } from "react-icons/md";
import { FiArrowLeft, FiChevronRight, FiEye, FiEyeOff } from "react-icons/fi";
import AuthLayout from "../../components/auth/AuthLayout.jsx";
import AuthInput from "../../components/auth/AuthInput.jsx";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;
const STRONG_PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const initialEmail =
    location.state?.email || searchParams.get("email") || "";

  const [email, setEmail] = useState(initialEmail);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [isReset, setIsReset] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(
    initialEmail ? RESEND_COOLDOWN_SECONDS : 0
  );

  const inputRefs = useRef([]);
  const hasPrefilledEmail = Boolean(initialEmail);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  useEffect(() => {
    if (hasPrefilledEmail) {
      inputRefs.current[0]?.focus();
    }
  }, [hasPrefilledEmail]);

  const clearMessages = () => {
    if (error) setError("");
    if (info) setInfo("");
  };

  const handleDigitChange = (index, value) => {
    clearMessages();

    const digits = value.replace(/\D/g, "");

    if (!digits) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    if (digits.length > 1) {
      const next = [...otpDigits];
      digits
        .slice(0, OTP_LENGTH - index)
        .split("")
        .forEach((digit, offset) => {
          next[index + offset] = digit;
        });
      setOtpDigits(next);

      const nextFocus = Math.min(index + digits.length, OTP_LENGTH - 1);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digits;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;
    clearMessages();

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((digit, idx) => {
      next[idx] = digit;
    });
    setOtpDigits(next);

    const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    const normalizedEmail = email.trim().toLowerCase();
    const otp = otpDigits.join("");

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (otp.length !== OTP_LENGTH) {
      setError("Please enter the complete 6-digit reset code.");
      return;
    }

    if (!STRONG_PASSWORD_PATTERN.test(password)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Connect POST /api/auth/reset-password here
      console.log({
        email: normalizedEmail,
        otp,
        password,
      });
      setIsReset(true);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.msg ||
          "Invalid or expired reset code. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isResending) return;

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setError("Please enter your email address first.");
      return;
    }

    clearMessages();
    setIsResending(true);

    try {
      // TODO: Connect POST /api/auth/forgot-password here
      console.log({ email: normalizedEmail });
      setOtpDigits(Array(OTP_LENGTH).fill(""));
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setInfo(
        "If an account exists with that email, a new reset code has been sent."
      );
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.msg ||
          "Could not resend the reset code. Please try again."
      );
    } finally {
      setIsResending(false);
    }
  };

  const isOtpComplete = otpDigits.every((digit) => digit !== "");

  return (
    <AuthLayout compact>
      {/* Icon Badge & Heading */}
      <div className="mb-4 text-center xl:mb-5">
        <div
          className={`mx-auto mb-3 flex size-13 items-center justify-center rounded-full border shadow-sm ${
            isReset
              ? "border-emerald-200 bg-emerald-50 text-emerald-600"
              : "border-[#E6B95E]/40 bg-[#FDF7EA] text-[#C89228]"
          }`}
        >
          {isReset ? (
            <MdCheckCircle className="size-7" />
          ) : (
            <MdLockReset className="size-7" />
          )}
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-[#0D1321]">
          {isReset ? "Password Reset!" : "Reset Your Password"}
        </h2>

        <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
          {isReset ? (
            "Your password has been updated. You can now sign in with your new password."
          ) : hasPrefilledEmail ? (
            <>
              Enter the 6-digit code sent to{" "}
              <span className="font-semibold text-[#111827]">
                {initialEmail}
              </span>{" "}
              and choose a new password.
            </>
          ) : (
            "Enter your email, the 6-digit reset code, and your new password."
          )}
        </p>
      </div>

      {/* Error / Info Banners */}
      {error && (
        <div
          role="alert"
          className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-600"
        >
          {error}
        </div>
      )}

      {info && !isReset && (
        <div
          role="status"
          className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-700"
        >
          {info}
        </div>
      )}

      {isReset ? (
        /* Success State */
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99]"
        >
          <span>Go to Login</span>
          <FiChevronRight className="size-5 stroke-[2.6]" />
        </button>
      ) : (
        /* Reset Password Form */
        <>
          <form onSubmit={handleSubmit} className="space-y-3">
            {!hasPrefilledEmail && (
              <AuthInput
                compact
                type="email"
                name="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearMessages();
                }}
                leftIcon={<MdEmail className="size-4.5" />}
                autoComplete="email"
              />
            )}

            {/* 6-Digit OTP Boxes */}
            <div>
              <label className="mb-1.5 block text-center text-xs font-semibold tracking-wider text-[#4B5563] uppercase">
                Reset Code
              </label>

              <div
                className="grid grid-cols-6 gap-2 sm:gap-2.5"
                onPaste={handlePaste}
              >
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={OTP_LENGTH}
                    value={digit}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    aria-label={`Reset code digit ${index + 1}`}
                    className={`h-11 w-full rounded-xl border text-center text-lg font-bold text-[#111827] transition-all duration-200 outline-none focus:border-[#D49B35] focus:ring-2 focus:ring-[#D49B35]/20 sm:h-12 ${
                      digit
                        ? "border-[#D49B35]/70 bg-[#FFFDF8]"
                        : "border-[#D6DAE1] bg-white hover:border-[#C2C8D2]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* New Password */}
            <AuthInput
              compact
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearMessages();
              }}
              leftIcon={<MdLock className="size-4.5" />}
              autoComplete="new-password"
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="flex size-7 cursor-pointer items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-gray-100 hover:text-[#C89228]"
                >
                  {showPassword ? (
                    <FiEye className="size-4" />
                  ) : (
                    <FiEyeOff className="size-4" />
                  )}
                </button>
              }
            />

            {/* Confirm New Password */}
            <AuthInput
              compact
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearMessages();
              }}
              leftIcon={<MdLock className="size-4.5" />}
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
                  className="flex size-7 cursor-pointer items-center justify-center rounded-lg text-[#4B5563] transition-colors hover:bg-gray-100 hover:text-[#C89228]"
                >
                  {showConfirmPassword ? (
                    <FiEye className="size-4" />
                  ) : (
                    <FiEyeOff className="size-4" />
                  )}
                </button>
              }
            />

            <p className="text-center text-xs text-[#6B7280]">
              Use 8+ characters with uppercase, lowercase, a number, and a
              symbol.
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !isOtpComplete}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 xl:h-12"
            >
              <span>{isSubmitting ? "Resetting..." : "Reset Password"}</span>
              {!isSubmitting && (
                <FiChevronRight className="size-5 stroke-[2.6]" />
              )}
            </button>
          </form>

          {/* Resend Code */}
          <div className="mt-4 text-center text-sm text-[#4B5563]">
            Didn&apos;t receive the code?{" "}
            {cooldown > 0 ? (
              <span className="font-semibold text-[#6B7280]">
                Resend in {cooldown}s
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="cursor-pointer font-bold text-[#C89228] transition-colors hover:text-[#A77014] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isResending ? "Sending..." : "Resend Code"}
              </button>
            )}
          </div>

          {/* Back to Login */}
          <div className="mt-4 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] transition-colors hover:text-[#C89228]"
            >
              <FiArrowLeft className="size-4" />
              <span>Back to Login</span>
            </Link>
          </div>
        </>
      )}
    </AuthLayout>
  );
};

export default ResetPasswordPage;

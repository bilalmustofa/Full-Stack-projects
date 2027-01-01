import { useEffect, useRef, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { MdEmail, MdMarkEmailRead } from "react-icons/md";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";
import AuthLayout from "../../components/auth/AuthLayout.jsx";
import AuthInput from "../../components/auth/AuthInput.jsx";
import { verifyEmailOtp } from "../../services/auth/auth.service.js";
import { getApiErrorMessage } from "../../services/api.js";

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const initialEmail =
    location.state?.email || searchParams.get("email") || "";
  const initialMessage = location.state?.message || "";

  const [email, setEmail] = useState(initialEmail);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(initialMessage);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(
    initialEmail ? RESEND_COOLDOWN_SECONDS : 0
  );

  const inputRefs = useRef([]);
  const redirectTimerRef = useRef(null);
  const hasPrefilledEmail = Boolean(initialEmail);

  // Clean up redirect timer on unmount
  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  // Countdown timer for resending the OTP
  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  // Focus first OTP box automatically when email is already known
  useEffect(() => {
    if (hasPrefilledEmail) {
      inputRefs.current[0]?.focus();
    }
  }, [hasPrefilledEmail]);

  const handleDigitChange = (index, value) => {
    if (error) setError("");
    if (success) setSuccess("");

    // Keep digits only
    const digits = value.replace(/\D/g, "");

    if (!digits) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    // Handle multi-digit input (e.g. mobile SMS autofill or paste)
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
    if (error) setError("");
    if (success) setSuccess("");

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
    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();
    const otp = otpDigits.join("");

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (otp.length !== OTP_LENGTH) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setIsSubmitting(true);

    try {
      const data = await verifyEmailOtp({ email: normalizedEmail, otp });
      const message =
        data?.message || "Email verified successfully! Redirecting to login...";
      setSuccess(message);

      redirectTimerRef.current = setTimeout(() => {
        navigate("/login", {
          state: {
            email: data?.user?.email || normalizedEmail,
            message: "Email verified successfully. Please sign in.",
          },
        });
      }, 2000);
    } catch (err) {
      setError(
        getApiErrorMessage(
          err,
          "Invalid or expired verification code. Please try again."
        )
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

    setError("");
    setSuccess("");
    setIsResending(true);

    try {
      // TODO: Connect POST /api/auth/resend-email-otp here
      console.log({ email: normalizedEmail });
      setOtpDigits(Array(OTP_LENGTH).fill(""));
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setSuccess("A new verification code has been sent to your email.");
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.msg ||
          "Could not resend the verification code. Please try again."
      );
    } finally {
      setIsResending(false);
    }
  };

  const isOtpComplete = otpDigits.every((digit) => digit !== "");

  return (
    <AuthLayout>
      {/* Icon Badge & Heading */}
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-[#E6B95E]/40 bg-[#FDF7EA] text-[#C89228] shadow-sm">
          <MdMarkEmailRead className="size-7" />
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-[#0D1321] xl:text-[28px]">
          Verify Your Email
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
          {hasPrefilledEmail ? (
            <>
              We sent a 6-digit verification code to{" "}
              <span className="font-semibold text-[#111827]">
                {initialEmail}
              </span>
              .
            </>
          ) : (
            "Enter your email and the 6-digit code we sent to your inbox."
          )}
        </p>
      </div>

      {/* Error / Success Messages */}
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700"
        >
          {success}
        </div>
      )}

      {/* Verification Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email Input (shown when user arrives without email state/query) */}
        {!hasPrefilledEmail && (
          <AuthInput
            type="email"
            name="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            leftIcon={<MdEmail className="size-5" />}
            autoComplete="email"
          />
        )}

        {/* 6-Digit OTP Boxes */}
        <div>
          <label className="mb-2 block text-center text-xs font-semibold tracking-wider text-[#4B5563] uppercase">
            Verification Code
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
                aria-label={`Verification code digit ${index + 1}`}
                className={`h-13 w-full rounded-xl border text-center text-xl font-bold text-[#111827] transition-all duration-200 outline-none focus:border-[#D49B35] focus:ring-2 focus:ring-[#D49B35]/20 sm:h-14 ${
                  digit
                    ? "border-[#D49B35]/70 bg-[#FFFDF8]"
                    : "border-[#D6DAE1] bg-white hover:border-[#C2C8D2]"
                }`}
              />
            ))}
          </div>

          <p className="mt-2.5 text-center text-xs text-[#6B7280]">
            This code expires in 5 minutes. Check your Spam folder if needed.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !isOtpComplete}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isSubmitting ? "Verifying..." : "Verify Email"}</span>
          {!isSubmitting && <FiChevronRight className="size-5 stroke-[2.6]" />}
        </button>
      </form>

      {/* Resend Code */}
      <div className="mt-5 text-center text-sm text-[#4B5563]">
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
      <div className="mt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] transition-colors hover:text-[#C89228]"
        >
          <FiArrowLeft className="size-4" />
          <span>Back to Login</span>
        </Link>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmailPage;
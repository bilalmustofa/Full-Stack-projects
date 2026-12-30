import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdEmail, MdLockReset, MdMarkEmailRead } from "react-icons/md";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";
import AuthLayout from "../../components/auth/AuthLayout.jsx";
import AuthInput from "../../components/auth/AuthInput.jsx";

const RESEND_COOLDOWN_SECONDS = 60;

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Connect POST /api/auth/forgot-password here
      console.log({ email: normalizedEmail });
      setSubmittedEmail(normalizedEmail);
      setIsSent(true);
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.msg ||
          "Unable to send reset code right now. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isResending || !submittedEmail) return;

    setError("");
    setIsResending(true);

    try {
      // TODO: Connect POST /api/auth/forgot-password here
      console.log({ email: submittedEmail });
      setCooldown(RESEND_COOLDOWN_SECONDS);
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

  const handleChangeEmail = () => {
    setIsSent(false);
    setError("");
    setCooldown(0);
  };

  return (
    <AuthLayout>
      {/* Icon Badge & Heading */}
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-[#E6B95E]/40 bg-[#FDF7EA] text-[#C89228] shadow-sm">
          {isSent ? (
            <MdMarkEmailRead className="size-7" />
          ) : (
            <MdLockReset className="size-7" />
          )}
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-[#0D1321] xl:text-[28px]">
          {isSent ? "Check Your Email" : "Forgot Password?"}
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
          {isSent ? (
            <>
              If an account exists for{" "}
              <span className="font-semibold text-[#111827]">
                {submittedEmail}
              </span>
              , we&apos;ve sent a 6-digit password reset code.
            </>
          ) : (
            "Enter your email address and we'll send you a 6-digit code to reset your password."
          )}
        </p>
      </div>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600"
        >
          {error}
        </div>
      )}

      {!isSent ? (
        /* Request Reset Code Form */
        <form onSubmit={handleSubmit} className="space-y-4">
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isSubmitting ? "Sending Code..." : "Send Reset Code"}</span>
            {!isSubmitting && <FiChevronRight className="size-5 stroke-[2.6]" />}
          </button>
        </form>
      ) : (
        /* Post-Submit Confirmation State */
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-xs leading-relaxed font-medium text-emerald-700">
            The reset code expires in 5 minutes. Don&apos;t see it? Check your
            Spam or Junk folder.
          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/reset-password", { state: { email: submittedEmail } })
            }
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-linear-to-b from-[#E5B84B] via-[#C89228] to-[#A77014] text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(200,146,40,0.6)] transition-all duration-200 hover:brightness-105 active:scale-[0.99]"
          >
            <span>Enter Reset Code</span>
            <FiChevronRight className="size-5 stroke-[2.6]" />
          </button>

          <div className="flex flex-col items-center gap-2 pt-1 text-sm text-[#4B5563]">
            <p>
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
            </p>

            <button
              type="button"
              onClick={handleChangeEmail}
              className="cursor-pointer text-xs font-semibold text-[#6B7280] transition-colors hover:text-[#111827]"
            >
              Use a different email address
            </button>
          </div>
        </div>
      )}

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

export default ForgotPasswordPage;
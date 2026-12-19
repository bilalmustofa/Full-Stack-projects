/**
 * AuthForm Component
 *
 * Reusable authentication form supporting "login" and "register" modes,
 * aligned with the backend auth schema (`email`, `password`, plus client-side `confirmPassword` on register).
 */
import Input from "../common/Input.jsx";
import Button from "../common/Button.jsx";

/**
 * Renders a controlled login or registration form.
 *
 * @param {object} props
 * @param {"login" | "register"} [props.mode="login"] - Determines fields and submit label
 * @param {{ email?: string, password?: string, confirmPassword?: string }} [props.formData={}] - Controlled form state
 * @param {(event: import('react').ChangeEvent<HTMLInputElement>) => void} props.onChange - Input change handler
 * @param {(event: import('react').FormEvent<HTMLFormElement>) => void} props.onSubmit - Form submit handler
 * @param {boolean} [props.loading=false] - Disables inputs and shows loading feedback while submitting
 * @param {{ email?: string, password?: string, confirmPassword?: string, general?: string }} [props.errors={}] - Validation and server error messages
 * @returns {import('react').JSX.Element}
 */
const AuthForm = ({
    mode = "login",
    formData = {},
    onChange,
    onSubmit,
    loading = false,
    errors = {},
}) => {
    const isRegister = mode === "register";

    return (
        <form onSubmit={onSubmit} className="w-full space-y-4 sm:space-y-5">
            {/* Form-level server/API error banner */}
            {errors?.general && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                    {errors.general}
                </div>
            )}

            <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email ?? ""}
                onChange={onChange}
                placeholder="you@example.com"
                autoComplete="email"
                error={errors?.email}
                disabled={loading}
                required
            />

            <Input
                label="Password"
                type="password"
                name="password"
                value={formData?.password ?? ""}
                onChange={onChange}
                placeholder={
                    isRegister ? "At least 6 characters" : "Enter your password"
                }
                autoComplete={isRegister ? "new-password" : "current-password"}
                error={errors?.password}
                disabled={loading}
                required
            />

            {isRegister && (
                <Input
                    label="Confirm Password"
                    type="password"
                    name="confirmPassword"
                    value={formData?.confirmPassword ?? ""}
                    onChange={onChange}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    error={errors?.confirmPassword}
                    disabled={loading}
                    required
                />
            )}

            <Button
                type="submit"
                loading={loading}
                loadingText={isRegister ? "Creating account..." : "Signing in..."}
                className="w-full"
            >
                {isRegister ? "Create Account" : "Login"}
            </Button>
        </form>
    );
};

export default AuthForm;

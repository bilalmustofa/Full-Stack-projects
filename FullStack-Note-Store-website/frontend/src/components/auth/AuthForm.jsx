/**
 * AuthForm Component
 *
 * Reusable authentication form supporting both "login" and "register" modes,
 * with responsive field layout, inline validation errors, server error banner,
 * and loading state protection.
 */
import Input from "../common/Input";
import Button from "../common/Button";

/**
 * Renders a controlled login or registration form.
 *
 * @param {object} props
 * @param {"login" | "register"} [props.mode="login"] - Determines which fields and submit label to render
 * @param {{ first_name?: string, last_name?: string, email?: string, password?: string }} [props.formData={}] - Controlled form state object
 * @param {(event: import('react').ChangeEvent<HTMLInputElement>) => void} props.onChange - Input change handler
 * @param {(event: import('react').FormEvent<HTMLFormElement>) => void} props.onSubmit - Form submit handler
 * @param {boolean} [props.loading=false] - Disables inputs and shows loading feedback while submitting
 * @param {{ first_name?: string, last_name?: string, email?: string, password?: string, general?: string }} [props.errors={}] - Field-level and form-level error messages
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
            {/* Optional form-level server/API error banner */}
            {errors?.general && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                    {errors.general}
                </div>
            )}

            {/* Registration-only name fields (stacked on mobile, 2 columns on sm+) */}
            {isRegister && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="First Name"
                        name="first_name"
                        value={formData?.first_name ?? ""}
                        onChange={onChange}
                        placeholder="Enter your first name"
                        autoComplete="given-name"
                        error={errors?.first_name}
                        disabled={loading}
                        required
                    />

                    <Input
                        label="Last Name"
                        name="last_name"
                        value={formData?.last_name ?? ""}
                        onChange={onChange}
                        placeholder="Enter your last name"
                        autoComplete="family-name"
                        error={errors?.last_name}
                        disabled={loading}
                        required
                    />
                </div>
            )}

            <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email ?? ""}
                onChange={onChange}
                placeholder="Enter your email"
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
                placeholder="Enter your password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                error={errors?.password}
                disabled={loading}
                required
            />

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

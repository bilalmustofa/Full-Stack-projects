/**
 * Button Component
 *
 * Reusable, accessible button component supporting multiple visual variants,
 * loading state feedback, and standard HTML button attributes.
 */

// Base styles shared across all button variants
const BASE_STYLES =
    "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

// Visual style presets mapped by the `variant` prop
const VARIANT_STYLES = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
};

/**
 * Renders a styled button element.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children - Button label or inner elements
 * @param {"button" | "submit" | "reset"} [props.type="button"] - Native button type
 * @param {"primary" | "secondary" | "danger"} [props.variant="primary"] - Visual style variant
 * @param {boolean} [props.disabled=false] - Disables user interaction when true
 * @param {boolean} [props.loading=false] - Shows loading text and disables clicks while pending
 * @param {string} [props.loadingText="Please wait..."] - Text displayed when `loading` is true
 * @param {(event: import('react').MouseEvent<HTMLButtonElement>) => void} [props.onClick] - Click handler
 * @param {string} [props.className=""] - Additional Tailwind/CSS classes to merge
 * @returns {import('react').JSX.Element}
 */
const Button = ({
    children,
    type = "button",
    variant = "primary",
    disabled = false,
    loading = false,
    loadingText = "Please wait...",
    onClick,
    className = "",
    ...rest
}) => {
    // Fall back to primary styles if an unrecognized variant is passed
    const variantStyles = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;

    // Combine base, variant, and custom classes cleanly without extra whitespace
    const combinedClassName = [BASE_STYLES, variantStyles, className]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            type={type}
            disabled={disabled || loading}
            aria-busy={loading}
            onClick={onClick}
            className={combinedClassName}
            {...rest}
        >
            {loading ? loadingText : children}
        </button>
    );
};

export default Button;

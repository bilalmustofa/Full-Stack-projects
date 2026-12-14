/**
 * Loader Component
 *
 * Reusable, responsive loading indicator with optional status message,
 * size presets, full-screen overlay mode, and screen-reader accessibility.
 */

// Responsive spinner dimensions mapped by `size` (mobile-first scaling)
const SIZE_STYLES = {
    sm: "w-4 h-4 sm:w-5 sm:h-5",
    md: "w-6 h-6 sm:w-8 sm:h-8",
    lg: "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12",
};

// Container layout presets for inline vs. full-screen overlay display
const CONTAINER_STYLES = {
    inline: "flex flex-col items-center justify-center gap-2 sm:gap-3 p-4",
    fullScreen:
        "fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 sm:gap-4 bg-white/80 backdrop-blur-xs px-4",
};

/**
 * Renders a responsive animated loading spinner.
 *
 * @param {object} props
 * @param {"sm" | "md" | "lg"} [props.size="md"] - Responsive spinner size preset
 * @param {string} [props.color="text-blue-600"] - Tailwind text color class for the spinner
 * @param {string} [props.message=""] - Optional visible status text shown beneath the spinner
 * @param {boolean} [props.fullScreen=false] - Covers the viewport as a centered overlay when true
 * @param {string} [props.className=""] - Additional Tailwind/CSS classes for the wrapper container
 * @returns {import('react').JSX.Element}
 */
const Loader = ({
    size = "md",
    color = "text-blue-600",
    message = "",
    fullScreen = false,
    className = "",
}) => {
    // Support preset sizes ("sm" | "md" | "lg") while allowing custom Tailwind size classes
    const sizeStyles = SIZE_STYLES[size] || size || SIZE_STYLES.md;
    const containerStyles = fullScreen
        ? CONTAINER_STYLES.fullScreen
        : CONTAINER_STYLES.inline;

    const combinedContainerClass = [containerStyles, className]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            role="status"
            aria-live="polite"
            aria-busy="true"
            className={combinedContainerClass}
        >
            {/* Lightweight inline SVG spinner (no external icon package required) */}
            <svg
                className={`animate-spin ${sizeStyles} ${color}`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                />
                <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
            </svg>

            {message ? (
                <p className="text-xs sm:text-sm md:text-base text-gray-600 text-center max-w-xs sm:max-w-sm">
                    {message}
                </p>
            ) : (
                <span className="sr-only">Loading...</span>
            )}
        </div>
    );
};

export default Loader;

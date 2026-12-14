/**
 * Modal Component
 *
 * Accessible, responsive dialog overlay supporting keyboard Escape closing,
 * backdrop click handling, body scroll locking, and scrollable content for mobile viewports.
 */
import { useEffect, useId } from "react";
import { FaTimes } from "react-icons/fa";
import Button from "./Button";

// Width presets mapped by `size` (also accepts custom Tailwind `max-w-*` classes)
const SIZE_STYLES = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
};

/**
 * Renders a centered modal dialog when `isOpen` is true.
 *
 * @param {object} props
 * @param {boolean} props.isOpen - Controls whether the modal is visible
 * @param {() => void} props.onClose - Callback fired when the modal requests to close
 * @param {string} [props.title] - Heading text displayed in the modal header
 * @param {import('react').ReactNode} props.children - Modal body content
 * @param {"sm" | "md" | "lg" | "xl" | string} [props.size="md"] - Preset size or custom Tailwind `max-w-*` class
 * @param {boolean} [props.closeOnBackdrop=true] - Closes the modal when clicking outside the dialog
 * @param {string} [props.className=""] - Additional Tailwind/CSS classes for the dialog container
 * @returns {import('react').JSX.Element | null}
 */
const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    size = "md",
    closeOnBackdrop = true,
    className = "",
}) => {
    const titleId = useId();

    useEffect(() => {
        if (!isOpen) return;

        // Close modal on Escape key press
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose?.();
            }
        };

        // Lock background scrolling while the dialog is open
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const sizeClass = SIZE_STYLES[size] || size || SIZE_STYLES.md;
    const dialogClassName = [
        "w-full max-h-[90vh] flex flex-col rounded-xl bg-white shadow-xl",
        sizeClass,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const handleBackdropClick = (event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) {
            onClose?.();
        }
    };

    return (
        <div
            onClick={handleBackdropClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                className={dialogClassName}
            >
                {/* Modal Header */}
                <div className="flex items-center justify-between gap-3 border-b border-gray-200 p-4 sm:p-5 shrink-0">
                    {title ? (
                        <h2
                            id={titleId}
                            className="text-base sm:text-lg font-semibold text-gray-800 truncate"
                        >
                            {title}
                        </h2>
                    ) : (
                        <span />
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-600 hover:bg-red-50 shrink-0"
                        aria-label="Close modal"
                    >
                        <FaTimes size={18} aria-hidden="true" />
                    </Button>
                </div>

                {/* Scrollable Modal Body */}
                <div className="p-4 sm:p-5 overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

export default Modal;

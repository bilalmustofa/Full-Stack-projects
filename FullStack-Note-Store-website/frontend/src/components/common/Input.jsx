/**
 * Input Component
 *
 * Reusable, accessible form input component with optional label,
 * validation error display, focus states, and native input attribute forwarding.
 */
import { useId } from "react";

// Base styles shared across all input states
const BASE_INPUT_STYLES =
    "w-full rounded-lg border px-4 py-2.5 outline-none transition focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-75";

// Border and focus ring styles mapped by validation state
const STATE_STYLES = {
    default: "border-gray-300 focus:border-blue-500 focus:ring-blue-100",
    error: "border-red-500 focus:border-red-500 focus:ring-red-100",
};

/**
 * Renders a labeled, controlled form input with inline validation feedback.
 *
 * @param {object} props
 * @param {string} [props.label] - Optional text label displayed above the input
 * @param {string} [props.id] - Explicit DOM id (falls back to `name` or a generated unique ID)
 * @param {string} [props.type="text"] - Native HTML input type (e.g., "text", "email", "password")
 * @param {string} [props.name] - Input name attribute
 * @param {string | number} [props.value] - Controlled input value
 * @param {(event: import('react').ChangeEvent<HTMLInputElement>) => void} [props.onChange] - Change event handler
 * @param {string} [props.placeholder] - Placeholder hint text
 * @param {string} [props.error] - Validation error message; highlights input when truthy
 * @param {boolean} [props.required=false] - Marks the field as required
 * @param {boolean} [props.disabled=false] - Disables user input when true
 * @param {string} [props.className=""] - Additional Tailwind/CSS classes for the input element
 * @returns {import('react').JSX.Element}
 */
const Input = ({
    label,
    id,
    type = "text",
    name,
    value,
    onChange,
    placeholder,
    error,
    required = false,
    disabled = false,
    className = "",
    ...rest
}) => {
    // Ensure a unique, deterministic ID for accessible label/error associations
    const generatedId = useId();
    const inputId = id || name || generatedId;
    const errorId = `${inputId}-error`;

    const stateClass = error ? STATE_STYLES.error : STATE_STYLES.default;
    const combinedClassName = [BASE_INPUT_STYLES, stateClass, className]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="w-full flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-sm font-medium text-gray-700"
                >
                    {label}
                    {required && (
                        <span className="text-red-500 ml-1" aria-hidden="true">
                            *
                        </span>
                    )}
                </label>
            )}

            <input
                id={inputId}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={combinedClassName}
                {...rest}
            />

            {error && (
                <p id={errorId} role="alert" className="text-sm text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;

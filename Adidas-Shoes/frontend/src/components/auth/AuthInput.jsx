const AuthInput = ({
  id,
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  leftIcon,
  rightElement,
  error,
  required = true,
  disabled = false,
  autoComplete,
  compact = false,
  className = "",
}) => {
  const inputId = id || name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-[#1F2937]"
        >
          {label}
        </label>
      )}

      <div className="relative w-full">
        {/* Left Icon */}
        {leftIcon && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-[18px] transition-colors ${
              error ? "text-red-500" : "text-[#4B5563]"
            }`}
          >
            {leftIcon}
          </span>
        )}

        {/* Input Field */}
        <input
          id={inputId}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error && inputId ? `${inputId}-error` : undefined}
          className={`${compact ? "h-10 text-[13.5px] xl:h-11 xl:text-[14px]" : "h-12 text-[14.5px]"} w-full rounded-xl border bg-white text-[#111827] outline-none transition-all duration-200 placeholder:text-[#6B7280] disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 ${
            leftIcon ? "pl-12" : "pl-4"
          } ${rightElement ? "pr-12" : "pr-4"} ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-[#D6DAE1] hover:border-[#C2C8D2] focus:border-[#D49B35] focus:ring-2 focus:ring-[#D49B35]/20"
          } ${className}`}
        />

        {/* Right Element (password visibility toggle) */}
        {rightElement && (
          <div className="absolute right-3.5 top-1/2 flex -translate-y-1/2 items-center justify-center ">
            {rightElement}
          </div>
        )}
      </div>

      {/* Validation Error Message */}
      {error && (
        <p
          id={inputId ? `${inputId}-error` : undefined}
          role="alert"
          className="mt-1.5 pl-1 text-xs font-medium text-red-500"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default AuthInput;

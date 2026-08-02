import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputClassName?: string;
  placeholder?: string;
  rightIconClick?: () => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = "text",
      error = false,
      leftIcon,
      rightIcon,
      className = "",
      inputClassName = "",
      disabled,
      placeholder,
      rightIconClick,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        className={`
          w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all
          ${
            error
              ? "border-red-500"
              : "border-secondary-80/15 focus-within:border-accent"
          }
            
          ${disabled ? "cursor-not-allowed opacity-60" : ""}

          ${inputClassName}
        `}
      >
        {leftIcon && (
          <span className="mr-3 shrink-0 text-secondary-80">{leftIcon}</span>
        )}

        <input
          placeholder={placeholder}
          ref={ref}
          type={type}
          disabled={disabled}
          className={`
            w-full
            bg-transparent
            text-secondary
            placeholder:text-secondary-80
            outline-none

            ${className}
          `}
          {...props}
        />

        {rightIcon &&
          (rightIconClick ? (
            <button
              type="button"
              className="ml-3 shrink-0 text-secondary-80 bg-transparent border-0 p-0 cursor-pointer focus:outline-none"
              onClick={rightIconClick}
              disabled={disabled}
              aria-label="Right icon action"
            >
              {rightIcon}
            </button>
          ) : (
            <span className="ml-3 shrink-0 text-secondary-80">{rightIcon}</span>
          ))}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;

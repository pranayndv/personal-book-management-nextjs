import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  customSize?: string;
  fullWidth?: boolean;
  loading?: boolean;
}

export default function Button({
  type,
  children,
  className = "",
  variant = "primary",
  size = "md",
  customSize,
  fullWidth = false,
  loading = false,
  disabled,
  ...props
}: Readonly<ButtonProps>) {
  const base =
    "flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-200 ease-in-out ";
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-sm",
    lg: "h-14 px-8 text-base",
  };

  const variants = {
    primary:
      "bg-indigo-600 text-white  font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm hover:shadow-lg hover:-translate-y-0.5",

    secondary:
      " border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50",

    outline:
      "border border-accent bg-transparent text-accent hover:bg-accent/10 disabled:opacity-50",

    ghost:
      "bg-transparent text-secondary hover:bg-secondary/5 disabled:opacity-50",

    danger: "bg-red-500 text-white hover:bg-red-600 disabled:bg-red-400",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        ${base}
        ${customSize ?? sizes[size]}
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}

      {children}
    </button>
  );
}

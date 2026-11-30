import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "emerald" | "purple" | "sea" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export function Button({
  children,
  variant = "emerald",
  size = "md",
  isLoading = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#101817] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg";

  const variantStyles = {
    emerald:
      "bg-ubm-emerald text-ubm-dark-950 hover:bg-ubm-emerald-light font-semibold shadow-emerald-glow focus:ring-ubm-emerald",
    purple:
      "bg-ubm-purple text-white hover:bg-ubm-plum font-semibold shadow-purple-glow focus:ring-ubm-plum",
    sea: "bg-ubm-sea text-white hover:bg-ubm-sea-light focus:ring-ubm-sea",
    outline:
      "border border-ubm-emerald/40 text-ubm-emerald hover:bg-ubm-emerald/10 focus:ring-ubm-emerald",
    ghost: "text-gray-300 hover:bg-ubm-dark-700 hover:text-white focus:ring-gray-500",
    danger: "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs shadow-sm",
    md: "px-4 py-2 text-sm shadow-md",
    lg: "px-6 py-3 text-base shadow-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center space-x-2">
          <svg className="animate-spin h-4 w-4 text-current" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}

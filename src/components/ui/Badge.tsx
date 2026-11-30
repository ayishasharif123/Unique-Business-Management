import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "purple" | "info" | "neutral";
  size?: "sm" | "md";
}

export function Badge({ children, variant = "neutral", size = "sm" }: BadgeProps) {
  const variantStyles = {
    success: "bg-emerald-950/80 text-emerald-400 border-emerald-800/50",
    warning: "bg-amber-950/80 text-amber-400 border-amber-800/50",
    danger: "bg-rose-950/80 text-rose-400 border-rose-800/50",
    purple: "bg-[#5B3A70]/40 text-purple-300 border-[#7A4E78]/50",
    info: "bg-[#0F4C45]/50 text-teal-300 border-[#186A61]/50",
    neutral: "bg-ubm-dark-700/80 text-gray-300 border-gray-700/50",
  };

  const sizeStyles = size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${variantStyles[variant]} ${sizeStyles}`}
    >
      {children}
    </span>
  );
}

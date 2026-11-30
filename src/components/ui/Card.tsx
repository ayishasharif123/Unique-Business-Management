import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: "emerald" | "purple" | "none";
}

export function Card({ children, className = "", glow = "none" }: CardProps) {
  const glowStyles = {
    emerald: "border border-ubm-emerald/30 shadow-emerald-glow",
    purple: "border border-ubm-purple/40 shadow-purple-glow",
    none: "border border-ubm-dark-700/60 shadow-lg",
  };

  return (
    <div
      className={`bg-gradient-to-br from-ubm-dark-800 to-ubm-dark-900 rounded-xl p-5 ${glowStyles[glow]} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-4 flex items-center justify-between ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`text-lg font-bold text-white tracking-wide ${className}`}>{children}</h3>;
}

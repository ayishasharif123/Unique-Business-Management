import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: LucideIcon;
  accentColor?: "emerald" | "purple" | "sea" | "plum";
}

export function StatCard({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  accentColor = "emerald",
}: StatCardProps) {
  const iconColors = {
    emerald: "bg-ubm-emerald/20 text-ubm-emerald border-ubm-emerald/30",
    purple: "bg-ubm-purple/30 text-purple-300 border-ubm-purple/50",
    sea: "bg-ubm-sea/40 text-teal-300 border-ubm-sea-light/40",
    plum: "bg-ubm-plum/30 text-pink-300 border-ubm-plum/40",
  };

  return (
    <div className="bg-gradient-to-br from-ubm-dark-800 to-ubm-dark-900 border border-ubm-dark-700/80 rounded-xl p-5 shadow-lg relative overflow-hidden group hover:border-ubm-emerald/40 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">{title}</p>
          <h4 className="text-2xl font-extrabold text-white mt-1">{value}</h4>
          {change && (
            <p className="text-xs mt-2 flex items-center space-x-1 font-medium">
              <span className={isPositive ? "text-ubm-emerald font-semibold" : "text-rose-400 font-semibold"}>
                {isPositive ? `↑ ${change}` : `↓ ${change}`}
              </span>
              <span className="text-gray-500">vs last month</span>
            </p>
          )}
        </div>
        <div className={`p-3.5 rounded-xl border ${iconColors[accentColor]} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-ubm-emerald/5 blur-2xl pointer-events-none group-hover:bg-ubm-emerald/15 transition-all" />
    </div>
  );
}

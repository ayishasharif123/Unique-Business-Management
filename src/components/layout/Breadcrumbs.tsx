"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav className="flex items-center space-x-2 text-xs text-gray-400 mb-6">
      <Link href="/dashboard" className="flex items-center space-x-1 hover:text-ubm-emerald transition">
        <Home className="w-3.5 h-3.5" />
        <span>Dashboard</span>
      </Link>
      {segments.slice(1).map((seg, idx) => {
        const href = "/" + segments.slice(0, idx + 2).join("/");
        const isLast = idx === segments.length - 2;
        const formatted = seg.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

        return (
          <React.Fragment key={href}>
            <ChevronRight className="w-3 h-3 text-gray-600" />
            {isLast ? (
              <span className="font-bold text-white capitalize">{formatted}</span>
            ) : (
              <Link href={href} className="hover:text-ubm-emerald transition capitalize">
                {formatted}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

"use client";

import React, { useState } from "react";
import { Search, Bell, User, Sparkles, ChevronDown } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  userName?: string;
  userRole?: string;
  businessName?: string;
  notificationsCount?: number;
}

export function Header({
  userName = "Business Owner",
  userRole = "BUSINESS_OWNER",
  businessName = "Unique Business",
  notificationsCount = 2,
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const sampleNotifications = [
    {
      id: 1,
      title: "Low Inventory Alert",
      desc: "HEPA Filter stock level is 4 (below min limit 5)",
      time: "10 mins ago",
      type: "alert",
    },
    {
      id: 2,
      title: "New Service Request",
      desc: "Robert Sterling submitted a diagnostic request",
      time: "1 hour ago",
      type: "info",
    },
  ];

  return (
    <header className="h-16 bg-ubm-dark-900/90 backdrop-blur-md border-b border-ubm-emerald/20 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Global Search Bar */}
      <div className="relative w-72 md:w-96">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search customers, jobs, invoices, inventory..."
          className="w-full bg-ubm-dark-800 border border-ubm-dark-700 text-sm text-white placeholder-gray-400 rounded-xl pl-10 pr-4 py-2 focus:outline-none focus:border-ubm-emerald focus:ring-1 focus:ring-ubm-emerald transition"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Quick Upgrade / Plan Badge */}
        <Link
          href="/dashboard/subscription"
          className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-ubm-emerald/20 to-ubm-purple/30 border border-ubm-emerald/40 text-xs font-semibold text-ubm-emerald hover:border-ubm-emerald transition shadow-emerald-glow"
        >
          <Sparkles className="w-3.5 h-3.5 text-ubm-emerald animate-pulse" />
          <span>PRO PLAN ACTIVE</span>
        </Link>

        {/* Notification Icon */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 text-gray-300 hover:text-white hover:border-ubm-emerald/40 transition relative"
          >
            <Bell className="w-5 h-5" />
            {notificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {notificationsCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-ubm-dark-900 border border-ubm-emerald/30 rounded-2xl shadow-emerald-glow overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-ubm-dark-700 bg-ubm-dark-800 flex items-center justify-between">
                <span className="text-sm font-bold text-white">Notifications</span>
                <span className="text-xs text-ubm-emerald font-semibold">{notificationsCount} New</span>
              </div>
              <div className="divide-y divide-ubm-dark-700/60 max-h-64 overflow-y-auto">
                {sampleNotifications.map((n) => (
                  <div key={n.id} className="p-3.5 hover:bg-ubm-dark-800 transition">
                    <p className="text-xs font-bold text-white">{n.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{n.desc}</p>
                    <span className="text-[10px] text-gray-500 mt-1 block">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center space-x-3 pl-2 border-l border-ubm-dark-700">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-ubm-emerald to-ubm-purple flex items-center justify-center text-white font-bold text-sm shadow-purple-glow">
            {userName.charAt(0)}
          </div>
          <div className="hidden md:block">
            <span className="text-sm font-bold text-white block leading-tight">{userName}</span>
            <span className="text-[10px] text-ubm-emerald font-semibold tracking-wider block uppercase">
              {userRole.replace("_", " ")}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

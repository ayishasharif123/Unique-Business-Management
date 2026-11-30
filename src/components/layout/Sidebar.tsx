"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Wrench,
  FileText,
  Briefcase,
  UserCheck,
  Calendar,
  Package,
  Truck,
  ShoppingBag,
  CreditCard,
  DollarSign,
  PieChart,
  Star,
  ShieldCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Building,
  Activity,
  Award,
} from "lucide-react";

interface SidebarProps {
  userRole?: string;
  businessName?: string;
}

export function Sidebar({ userRole = "BUSINESS_OWNER", businessName = "Unique Business" }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const mainNavigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Customers", href: "/dashboard/customers", icon: Users },
    { name: "Services", href: "/dashboard/services", icon: Wrench },
    { name: "Service Requests", href: "/dashboard/service-requests", icon: FileText },
    { name: "Jobs", href: "/dashboard/jobs", icon: Briefcase },
    { name: "Technicians", href: "/dashboard/technicians", icon: UserCheck },
    { name: "Appointments", href: "/dashboard/appointments", icon: Calendar },
    { name: "Inventory", href: "/dashboard/inventory", icon: Package },
    { name: "Suppliers", href: "/dashboard/suppliers", icon: Truck },
    { name: "Purchases", href: "/dashboard/purchases", icon: ShoppingBag },
    { name: "Invoices", href: "/dashboard/invoices", icon: CreditCard },
    { name: "Payments", href: "/dashboard/payments", icon: DollarSign },
    { name: "Expenses", href: "/dashboard/expenses", icon: DollarSign },
    { name: "Reports & Analytics", href: "/dashboard/reports", icon: PieChart },
    { name: "Reviews", href: "/dashboard/reviews", icon: Star },
    { name: "Activity Logs", href: "/dashboard/activity-logs", icon: Activity },
    { name: "Subscription", href: "/dashboard/subscription", icon: Award },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  if (userRole === "SUPER_ADMIN") {
    mainNavigation.unshift(
      { name: "Super Admin Panel", href: "/admin", icon: ShieldCheck }
    );
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/auth/login";
  };

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 bg-gradient-to-b from-[#0F4C45] via-[#17231F] to-[#101817] border-r border-[#19A974]/20 transition-all duration-300 flex flex-col ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#19A974]/20 bg-[#0F4C45]/80">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#19A974] to-[#5B3A70] flex items-center justify-center font-black text-white text-xl shadow-emerald-glow">
              U
            </div>
            <div>
              <span className="font-extrabold text-white tracking-wider block text-sm leading-none">
                UBM
              </span>
              <span className="text-[10px] text-emerald-400 font-medium tracking-tight block mt-1">
                Management SaaS
              </span>
            </div>
          </Link>
        )}
        {collapsed && (
          <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-[#19A974] to-[#5B3A70] flex items-center justify-center font-black text-white text-xl shadow-emerald-glow">
            U
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-ubm-dark-700 transition"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Business Name Badge */}
      {!collapsed && (
        <div className="px-4 py-3 bg-[#17231F]/90 border-b border-white/5 flex items-center space-x-2">
          <Building className="w-4 h-4 text-ubm-emerald shrink-0" />
          <span className="text-xs font-semibold text-gray-200 truncate">{businessName}</span>
        </div>
      )}

      {/* Nav Menu */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {mainNavigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-ubm-emerald/20 to-ubm-purple/30 text-ubm-emerald border border-ubm-emerald/40 font-semibold shadow-emerald-glow"
                  : "text-gray-300 hover:bg-ubm-dark-700/60 hover:text-white"
              } ${collapsed ? "justify-center px-0" : ""}`}
              title={collapsed ? item.name : undefined}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? "text-ubm-emerald" : "text-gray-400"}`} />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </div>

      {/* Logout */}
      <div className="p-3 border-t border-[#19A974]/20 bg-[#101817]">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition ${
            collapsed ? "justify-center px-0" : ""
          }`}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

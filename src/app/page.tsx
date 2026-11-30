import React from "react";
import Link from "next/link";
import {
  Shield,
  Zap,
  BarChart3,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Wrench,
  PackageCheck,
  CreditCard,
  Building2,
  Lock,
  Calendar,
  Star,
} from "lucide-react";

export default function LandingPage() {
  const supportedBusinesses = [
    "Auto Repair & Diagnostics",
    "HVAC & Climate Systems",
    "Electrical Contracting",
    "Plumbing & Hydraulics",
    "Appliance Repair",
    "IT Field Services",
    "Property Maintenance",
    "Commercial Cleaning",
  ];

  const features = [
    {
      icon: Users,
      title: "Multi-Tenant CRM & Customers",
      desc: "Manage customer histories, vehicles, equipment, and contact points with complete tenant isolation.",
    },
    {
      icon: Wrench,
      title: "Job Dispatching & Technicians",
      desc: "Assign field service technicians, update job statuses live, and track labor hours seamlessly.",
    },
    {
      icon: PackageCheck,
      title: "Automated Stock Inventory",
      desc: "Real-time inventory tracking. Stock automatically decreases when parts are used in jobs and increases on purchases.",
    },
    {
      icon: CreditCard,
      title: "Smart Invoicing & Payments",
      desc: "Generate line-item invoices with automated taxes and discounts. Track partial payments and remaining balances.",
    },
    {
      icon: BarChart3,
      title: "Profit & Financial Analytics",
      desc: "Instant Profit & Loss statements (Revenue − Parts Cost − Operating Expenses) with CSV and PDF export.",
    },
    {
      icon: Lock,
      title: "Enterprise Multi-Tenant Security",
      desc: "Role-Based Access Control (RBAC), bcrypt encryption, and isolated tenant records per business.",
    },
  ];

  const pricingPlans = [
    {
      name: "FREE",
      price: "$0",
      desc: "Perfect for sole operators and small shops getting started.",
      limits: "Up to 2 Users • 20 Customers • 15 Jobs",
      features: ["Basic CRM", "Job Dispatching", "Invoicing", "Standard Support"],
      cta: "Start Free",
      highlight: false,
    },
    {
      name: "PROFESSIONAL",
      price: "$79",
      period: "/month",
      desc: "Ideal for growing service & technical teams requiring full automation.",
      limits: "Up to 15 Users • 500 Customers • 300 Jobs",
      features: [
        "Automated Inventory Updates",
        "Technician Dashboard",
        "PDF & CSV Data Export",
        "Low Stock Alerts",
        "Customer Review System",
        "24/7 Priority Support",
      ],
      cta: "Get Started Pro",
      highlight: true,
    },
    {
      name: "BUSINESS",
      price: "$199",
      period: "/month",
      desc: "Built for multi-location enterprises and large service operations.",
      limits: "Up to 50 Users • 2,500 Customers • 2,000 Jobs",
      features: [
        "Unlimited Advanced Analytics",
        "Multi-Branch Support",
        "Custom Role Permissions",
        "Dedicated Account Manager",
        "Custom Audit Logging",
      ],
      cta: "Contact Enterprise",
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#101817] text-gray-100 flex flex-col font-sans">
      {/* Header / Nav */}
      <header className="border-b border-[#19A974]/20 bg-[#101817]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#19A974] to-[#5B3A70] flex items-center justify-center font-black text-white text-2xl shadow-emerald-glow">
              U
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-wider block">UBM</span>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-tight">
                UNIQUE BUSINESS MANAGEMENT
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-ubm-emerald transition">
              Features
            </a>
            <a href="#businesses" className="hover:text-ubm-emerald transition">
              Supported Industries
            </a>
            <a href="#pricing" className="hover:text-ubm-emerald transition">
              Pricing Plans
            </a>
            <a href="#faq" className="hover:text-ubm-emerald transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <Link
              href="/auth/login"
              className="text-sm font-semibold text-gray-300 hover:text-white px-4 py-2 rounded-lg transition"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="text-sm font-semibold bg-ubm-emerald text-ubm-dark-950 px-5 py-2.5 rounded-xl hover:bg-ubm-emerald-light shadow-emerald-glow transition transform hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 px-6 overflow-hidden">
        {/* Glow backgrounds */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-ubm-sea via-ubm-emerald/20 to-ubm-purple/40 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-ubm-emerald/20 to-ubm-purple/30 border border-ubm-emerald/40 text-xs font-semibold text-ubm-emerald mb-6 shadow-emerald-glow">
            <Sparkles className="w-4 h-4 text-ubm-emerald animate-pulse" />
            <span>COMMERCIAL MULTI-TENANT SAAS SOLUTION</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Manage Your Business. <br />
            <span className="bg-gradient-to-r from-ubm-emerald via-emerald-300 to-purple-400 bg-clip-text text-transparent">
              Grow Your Success.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
            Unique Business Management (UBM) is the all-in-one operating platform engineered for field service, automotive, HVAC, and technical enterprises. Streamline customer service requests, jobs, technician dispatching, automated stock inventory, invoicing, and real-time Profit & Loss reports.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-ubm-emerald text-ubm-dark-950 font-extrabold text-base hover:bg-ubm-emerald-light shadow-emerald-glow transition transform hover:-translate-y-1 flex items-center justify-center space-x-3"
            >
              <span>Launch Business SaaS Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/auth/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 text-white font-bold text-base hover:bg-ubm-dark-700 transition flex items-center justify-center space-x-2"
            >
              <span>Demo Login</span>
            </Link>
          </div>

          {/* Quick Metrics Banner */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-ubm-dark-800/80 border border-ubm-dark-700">
              <p className="text-2xl font-black text-ubm-emerald">100%</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">Tenant Data Isolated</p>
            </div>
            <div className="p-4 rounded-2xl bg-ubm-dark-800/80 border border-ubm-dark-700">
              <p className="text-2xl font-black text-purple-400">Automated</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">Stock & Billing Logic</p>
            </div>
            <div className="p-4 rounded-2xl bg-ubm-dark-800/80 border border-ubm-dark-700">
              <p className="text-2xl font-black text-emerald-400">Real-Time</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">Profit & Loss Reports</p>
            </div>
            <div className="p-4 rounded-2xl bg-ubm-dark-800/80 border border-ubm-dark-700">
              <p className="text-2xl font-black text-pink-400">5 Roles</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">RBAC Security</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Industries */}
      <section id="businesses" className="py-16 bg-ubm-dark-900 border-y border-ubm-emerald/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-ubm-emerald mb-2">
              VERSATILE SAAS PLATFORM
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              Built for Technical & Local Service Businesses
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {supportedBusinesses.map((b, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700/80 flex items-center space-x-3 hover:border-ubm-emerald/40 transition"
              >
                <CheckCircle2 className="w-5 h-5 text-ubm-emerald shrink-0" />
                <span className="text-sm font-semibold text-gray-200">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-ubm-emerald mb-3">
              POWERFUL FUNCTIONAL FOUNDATION
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Everything Your Business Needs To Operate Smoothly
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="p-8 rounded-2xl bg-gradient-to-br from-ubm-dark-800 to-ubm-dark-900 border border-ubm-dark-700/80 hover:border-ubm-emerald/40 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
                >
                  <div className="w-14 h-14 rounded-2xl bg-ubm-emerald/10 border border-ubm-emerald/30 flex items-center justify-center text-ubm-emerald mb-6 group-hover:scale-110 transition">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{f.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-ubm-dark-900 border-t border-ubm-emerald/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-ubm-emerald mb-3">
              TRANSPARENT SAAS PRICING
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Flexible Plans Scaled for Businesses of Any Size
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                className={`p-8 rounded-3xl relative flex flex-col justify-between ${
                  plan.highlight
                    ? "bg-gradient-to-b from-[#17231F] via-[#0F4C45] to-[#101817] border-2 border-ubm-emerald shadow-emerald-glow scale-105"
                    : "bg-ubm-dark-800 border border-ubm-dark-700"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-ubm-emerald text-ubm-dark-950 text-xs font-extrabold uppercase tracking-wider">
                    MOST POPULAR
                  </span>
                )}
                <div>
                  <h4 className="text-xl font-extrabold text-white mb-2">{plan.name}</h4>
                  <p className="text-xs text-gray-400 mb-6">{plan.desc}</p>

                  <div className="flex items-baseline space-x-1 mb-4">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    {plan.period && <span className="text-sm text-gray-400">{plan.period}</span>}
                  </div>

                  <p className="text-xs font-semibold text-ubm-emerald mb-6 pb-4 border-b border-white/10">
                    {plan.limits}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-ubm-emerald shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/auth/signup"
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm text-center transition ${
                    plan.highlight
                      ? "bg-ubm-emerald text-ubm-dark-950 hover:bg-ubm-emerald-light shadow-emerald-glow"
                      : "bg-ubm-dark-700 text-white hover:bg-ubm-dark-600"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ubm-dark-700 bg-[#090F0E] py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-400">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#19A974] to-[#5B3A70] flex items-center justify-center font-black text-white text-sm">
              U
            </div>
            <span className="font-bold text-white text-sm">UNIQUE BUSINESS MANAGEMENT (UBM)</span>
          </div>

          <p>© 2026 UBM SaaS. Manage Your Business. Grow Your Success.</p>

          <div className="flex space-x-6">
            <a href="#features" className="hover:text-ubm-emerald transition">
              Privacy Policy
            </a>
            <a href="#features" className="hover:text-ubm-emerald transition">
              Terms of Service
            </a>
            <a href="#features" className="hover:text-ubm-emerald transition">
              Contact Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

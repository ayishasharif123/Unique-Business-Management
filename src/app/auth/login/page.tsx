"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      if (data.user.role === "SUPER_ADMIN") {
        router.push("/admin");
      } else if (!data.user.businessId) {
        router.push("/auth/onboarding");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090F0E] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Glows (Sea Green + Deep Purple) */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#0F4C45]/60 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#5B3A70]/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#17231F]/90 border border-[#19A974]/30 rounded-3xl p-8 shadow-emerald-glow relative z-10 backdrop-blur-xl">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#19A974] to-[#5B3A70] flex items-center justify-center font-black text-white text-2xl shadow-emerald-glow">
            U
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">UBM Authentication</h2>
          <p className="text-xs text-emerald-400 font-semibold tracking-wider uppercase mt-1">
            Manage Your Business. Grow Your Success.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@business.com"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald focus:ring-1 focus:ring-ubm-emerald transition"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider">
                Password
              </label>
              <Link href="/auth/forgot-password" className="text-xs text-ubm-emerald hover:underline font-semibold">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald focus:ring-1 focus:ring-ubm-emerald transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-ubm-emerald text-ubm-dark-950 font-extrabold text-sm hover:bg-ubm-emerald-light shadow-emerald-glow transition transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-ubm-dark-700 pt-6">
          <p className="text-xs text-gray-400">
            Don't have a business account?{" "}
            <Link href="/auth/signup" className="text-ubm-emerald font-bold hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

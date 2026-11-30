"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, User, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Signup failed");

      router.push("/auth/onboarding");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090F0E] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#0F4C45]/60 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#5B3A70]/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#17231F]/90 border border-[#19A974]/30 rounded-3xl p-8 shadow-emerald-glow relative z-10 backdrop-blur-xl">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#19A974] to-[#5B3A70] flex items-center justify-center font-black text-white text-2xl shadow-emerald-glow">
            U
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Create UBM Business Account</h2>
          <p className="text-xs text-emerald-400 font-semibold tracking-wider uppercase mt-1">
            Phase 1 Core SaaS Registration
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Jenkins"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald focus:ring-1 focus:ring-ubm-emerald transition"
              />
            </div>
          </div>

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
                placeholder="owner@mybusiness.com"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald focus:ring-1 focus:ring-ubm-emerald transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
              Password
            </label>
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
              <span>Registering Account...</span>
            ) : (
              <>
                <span>Continue to Business Onboarding</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-ubm-dark-700 pt-6">
          <p className="text-xs text-gray-400">
            Already registered?{" "}
            <Link href="/auth/login" className="text-ubm-emerald font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

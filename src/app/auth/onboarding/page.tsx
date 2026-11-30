"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Building, Phone, Mail, MapPin, DollarSign, Clock, Calendar, CheckCircle2, ArrowRight } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const [businessName, setBusinessName] = useState("Apex Technical & Automotive");
  const [businessType, setBusinessType] = useState("Auto Repair & Field Service");
  const [logo, setLogo] = useState("");
  const [phone, setPhone] = useState("+1 555 800 9000");
  const [email, setEmail] = useState("contact@apextech.com");
  const [address, setAddress] = useState("450 Innovation Parkway, Suite 100");
  const [currency, setCurrency] = useState("USD");
  const [workingDays, setWorkingDays] = useState("Mon-Sat");
  const [workingHours, setWorkingHours] = useState("08:00 - 18:00");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          businessType,
          logo,
          phone,
          email,
          address,
          currency,
          workingDays,
          workingHours,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Onboarding failed");

      router.push("/dashboard");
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

      <div className="w-full max-w-2xl bg-[#17231F]/90 border border-[#19A974]/30 rounded-3xl p-8 shadow-emerald-glow relative z-10 backdrop-blur-xl">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-ubm-dark-700">
          <div>
            <span className="text-xs font-bold text-ubm-emerald uppercase tracking-wider block">
              SETUP WIZARD — STEP {step} OF 2
            </span>
            <h2 className="text-2xl font-black text-white">Business Profile Setup</h2>
          </div>
          <div className="flex space-x-2">
            <span className={`w-3 h-3 rounded-full ${step >= 1 ? "bg-ubm-emerald shadow-emerald-glow" : "bg-ubm-dark-700"}`} />
            <span className={`w-3 h-3 rounded-full ${step >= 2 ? "bg-ubm-emerald shadow-emerald-glow" : "bg-ubm-dark-700"}`} />
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Business Name *
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Industry / Business Type
                </label>
                <input
                  type="text"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="e.g. HVAC, Electrical, Auto Diagnostics"
                  className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                    Official Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Physical Address
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full mt-4 py-3.5 rounded-xl bg-ubm-emerald text-ubm-dark-950 font-extrabold text-sm hover:bg-ubm-emerald-light shadow-emerald-glow transition flex items-center justify-center space-x-2"
              >
                <span>Next: Schedule & Currency Settings</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                    Currency Symbol
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="PKR">PKR (Rs)</option>
                    <option value="AED">AED (Dh)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                    Working Days
                  </label>
                  <input
                    type="text"
                    value={workingDays}
                    onChange={(e) => setWorkingDays(e.target.value)}
                    placeholder="Mon - Sat"
                    className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
                  Operating Hours
                </label>
                <input
                  type="text"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                  placeholder="08:00 - 18:00"
                  className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-ubm-emerald"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3.5 rounded-xl bg-ubm-dark-800 border border-ubm-dark-600 text-white font-bold text-sm hover:bg-ubm-dark-700 transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-2/3 py-3.5 rounded-xl bg-ubm-emerald text-ubm-dark-950 font-extrabold text-sm hover:bg-ubm-emerald-light shadow-emerald-glow transition flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <span>Initializing Tenant Workspace...</span>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Complete & Launch SaaS Workspace</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

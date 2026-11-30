"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Building, Phone, Mail, MapPin, DollarSign, Clock } from "lucide-react";

export default function SettingsPage() {
  const [businessName, setBusinessName] = useState("Unique Auto & Tech Solutions");
  const [phone, setPhone] = useState("+1 555 012 3456");
  const [email, setEmail] = useState("info@uniqueautotech.com");
  const [address, setAddress] = useState("100 Grand Executive Ave, Suite 400");
  const [currency, setCurrency] = useState("USD");
  const [workingDays, setWorkingDays] = useState("Mon-Sat");
  const [workingHours, setWorkingHours] = useState("08:00 - 18:00");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Business Settings & Branding</h1>
        <p className="text-xs text-gray-400">Configure company profile, currency symbol, working hours, and invoice header details.</p>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs font-semibold rounded-xl animate-fade-in">
          Settings updated successfully!
        </div>
      )}

      <Card glow="purple" className="max-w-3xl">
        <CardHeader>
          <CardTitle>Tenant Business Profile</CardTitle>
        </CardHeader>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Business Name</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Official Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Business Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="PKR">PKR (Rs)</option>
                <option value="AED">AED (Dh)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Working Days</label>
              <input
                type="text"
                value={workingDays}
                onChange={(e) => setWorkingDays(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Working Hours</label>
              <input
                type="text"
                value={workingHours}
                onChange={(e) => setWorkingHours(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" variant="emerald">
              Save Settings
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

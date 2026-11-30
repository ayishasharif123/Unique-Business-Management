"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, UserCheck, Phone, Mail, Wrench, Award } from "lucide-react";

export default function TechniciansPage() {
  const [technicians, setTechnicians] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skills, setSkills] = useState("");

  const fetchTechnicians = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/technicians");
      const data = await res.json();
      if (data.technicians) setTechnicians(data.technicians);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTechnicians();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/technicians", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, skills }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setModalOpen(false);
      setName("");
      setEmail("");
      setPhone("");
      setSkills("");
      fetchTechnicians();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Technicians Roster & Performance</h1>
          <p className="text-xs text-gray-400">Field service technicians, skill set matrix, active dispatches, and performance tracking.</p>
        </div>
        <Button variant="emerald" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Technician
        </Button>
      </div>

      {loading ? (
        <p className="text-xs text-gray-400">Loading technicians...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technicians.map((t) => (
            <Card key={t.id} glow="purple">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ubm-emerald to-ubm-purple flex items-center justify-center text-white font-extrabold text-lg shadow-emerald-glow">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">{t.name}</h3>
                    <Badge variant={t.status === "ACTIVE" ? "success" : "neutral"}>{t.status}</Badge>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-gray-300">
                <p className="flex items-center">
                  <Phone className="w-3.5 h-3.5 text-ubm-emerald mr-2" />
                  {t.phone}
                </p>
                {t.email && (
                  <p className="flex items-center text-gray-400">
                    <Mail className="w-3.5 h-3.5 text-purple-400 mr-2" />
                    {t.email}
                  </p>
                )}
                {t.skills && (
                  <p className="text-xs text-emerald-400 mt-2 font-medium">
                    <Wrench className="w-3.5 h-3.5 inline mr-1" />
                    Skills: {t.skills}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-ubm-dark-700/60 flex items-center justify-between text-xs">
                <span className="text-gray-400">Assigned Jobs:</span>
                <span className="font-extrabold text-white">{t.jobs?.length || 0} Jobs</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Register Technician Profile">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Technician Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Phone Number *</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 555 444 3322"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tech@ubm.com"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Technical Certifications & Skills</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="Electrical Diagnostics, Engine Overhaul, HVAC Tuning"
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Register Technician
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, Calendar as CalendarIcon, Clock, User, UserCheck } from "lucide-react";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [technicians, setTechnicians] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [customerId, setCustomerId] = useState("");
  const [technicianId, setTechnicianId] = useState("");
  const [title, setTitle] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [notes, setNotes] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [aRes, cRes, tRes] = await Promise.all([
        fetch("/api/appointments"),
        fetch("/api/customers"),
        fetch("/api/technicians"),
      ]);

      const aData = await aRes.json();
      const cData = await cRes.json();
      const tData = await tRes.json();

      if (aData.appointments) setAppointments(aData.appointments);
      if (cData.customers) setCustomers(cData.customers);
      if (tData.technicians) setTechnicians(tData.technicians);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId, technicianId, title, appointmentDate, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setModalOpen(false);
      setTitle("");
      setAppointmentDate("");
      setNotes("");
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    await fetch("/api/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    fetchData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Appointments & Scheduling</h1>
          <p className="text-xs text-gray-400">Schedule customer visits, technician site assignments, and appointment statuses.</p>
        </div>
        <Button variant="emerald" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Appointment
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scheduled Customer Visits</CardTitle>
          <Badge variant="purple">{appointments.length} Total Appointments</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading calendar...</p>
        ) : (
          <div className="divide-y divide-ubm-dark-700/60">
            {appointments.map((a) => (
              <div key={a.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-ubm-dark-800/40 transition">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-black text-ubm-emerald bg-ubm-emerald/10 border border-ubm-emerald/30 px-2.5 py-1 rounded-md">
                      {new Date(a.appointmentDate).toLocaleString()}
                    </span>
                    <Badge variant={a.status === "COMPLETED" ? "success" : a.status === "CANCELLED" ? "danger" : "info"}>
                      {a.status}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">{a.title}</h3>
                  <p className="text-xs text-gray-400">Customer: <strong className="text-gray-200">{a.customer.name}</strong> ({a.customer.phone})</p>
                  {a.technician && <p className="text-xs text-purple-300">Assigned Tech: {a.technician.name}</p>}
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {a.status !== "COMPLETED" && (
                    <Button variant="emerald" size="sm" onClick={() => handleStatusChange(a.id, "COMPLETED")}>
                      Mark Completed
                    </Button>
                  )}
                  {a.status !== "CANCELLED" && (
                    <Button variant="danger" size="sm" onClick={() => handleStatusChange(a.id, "CANCELLED")}>
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Schedule Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Schedule New Visit">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Select Customer *</label>
            <select
              required
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            >
              <option value="">-- Choose Customer --</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.phone})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Appointment Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Diagnostic Visit with Robert Sterling"
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Date & Time *</label>
              <input
                type="datetime-local"
                required
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Assigned Technician</label>
              <select
                value={technicianId}
                onChange={(e) => setTechnicianId(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              >
                <option value="">-- Select Field Technician --</option>
                {technicians.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Visit Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-ubm-emerald h-20"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Save Appointment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, FileText, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [customerId, setCustomerId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [rRes, cRes, sRes] = await Promise.all([
        fetch("/api/service-requests"),
        fetch("/api/customers"),
        fetch("/api/services"),
      ]);
      const rData = await rRes.json();
      const cData = await cRes.json();
      const sData = await sRes.json();

      if (rData.serviceRequests) setRequests(rData.serviceRequests);
      if (cData.customers) setCustomers(cData.customers);
      if (sData.services) setServices(sData.services);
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
      const res = await fetch("/api/service-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId, serviceId, title, description, priority }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setModalOpen(false);
      setTitle("");
      setDescription("");
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleConvertToJob = async (reqItem: any) => {
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: reqItem.customerId,
          serviceId: reqItem.serviceId,
          serviceRequestId: reqItem.id,
          title: reqItem.title,
          description: reqItem.description,
          priority: reqItem.priority,
          estimatedCost: reqItem.service?.price || 150.0,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      alert("Converted successfully into Active Job!");
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Service Requests Pipeline</h1>
          <p className="text-xs text-gray-400">Incoming service requests from customers. Convert approved requests directly into active jobs.</p>
        </div>
        <Button variant="emerald" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Service Request
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Customer Requests</CardTitle>
          <Badge variant="purple">{requests.length} Requests Total</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading requests...</p>
        ) : requests.length === 0 ? (
          <p className="text-xs text-gray-400 py-6">No requests currently in pipeline.</p>
        ) : (
          <div className="divide-y divide-ubm-dark-700/60">
            {requests.map((r) => (
              <div key={r.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-ubm-dark-800/40 transition">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Badge variant={r.priority === "HIGH" || r.priority === "URGENT" ? "danger" : "info"}>
                      {r.priority} PRIORITY
                    </Badge>
                    <Badge variant={r.status === "IN_PROGRESS" ? "success" : "warning"}>
                      {r.status}
                    </Badge>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">{r.title}</h4>
                  <p className="text-xs text-gray-400">Customer: <strong className="text-gray-200">{r.customer.name}</strong> ({r.customer.phone})</p>
                  {r.description && <p className="text-xs text-gray-400 italic">"{r.description}"</p>}
                </div>

                <div className="shrink-0 flex items-center space-x-3">
                  {r.status !== "IN_PROGRESS" && (
                    <Button variant="emerald" size="sm" onClick={() => handleConvertToJob(r)}>
                      <span>Convert to Job</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Customer Service Request">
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
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Request Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Engine light blinking during cold start"
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Target Service</label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              >
                <option value="">-- Select Service Offering --</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (${s.price})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              >
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
                <option value="URGENT">URGENT</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Description / Customer Notes</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-ubm-emerald h-20"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Submit Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

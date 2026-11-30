"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, Briefcase, UserCheck, Package, CheckCircle2, DollarSign } from "lucide-react";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [technicians, setTechnicians] = useState<any[]>([]);
  const [inventoryItems, setInventoryItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [partsModalOpen, setPartsModalOpen] = useState(false);

  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [partsItemId, setPartsItemId] = useState("");
  const [partsQty, setPartsQty] = useState("1");

  const [customerId, setCustomerId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [technicianId, setTechnicianId] = useState("");
  const [estimatedCost, setEstimatedCost] = useState("200");

  const [customers, setCustomers] = useState<any[]>([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [jRes, tRes, iRes, cRes] = await Promise.all([
        fetch("/api/jobs"),
        fetch("/api/technicians"),
        fetch("/api/inventory"),
        fetch("/api/customers"),
      ]);

      const jData = await jRes.json();
      const tData = await tRes.json();
      const iData = await iRes.json();
      const cData = await cRes.json();

      if (jData.jobs) setJobs(jData.jobs);
      if (tData.technicians) setTechnicians(tData.technicians);
      if (iData.items) setInventoryItems(iData.items);
      if (cData.customers) setCustomers(cData.customers);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId, title, description, technicianId, estimatedCost }),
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

  const handleAssignTechnician = async (jobId: string, techId: string) => {
    try {
      await fetch("/api/jobs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: jobId, technicianId: techId, status: "ASSIGNED" }),
      });
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleStatusChange = async (jobId: string, status: string) => {
    try {
      await fetch("/api/jobs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: jobId, status }),
      });
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleConsumeParts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob || !partsItemId) return;
    try {
      const res = await fetch("/api/jobs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedJob.id,
          partsUsedItemId: partsItemId,
          partsQuantity: parseInt(partsQty) || 1,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      alert("Parts recorded! Inventory stock automatically updated.");
      setPartsModalOpen(false);
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleCreateInvoiceForJob = async (job: any) => {
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: job.customerId,
          jobId: job.id,
          items: [
            {
              description: `Job Fulfillment: ${job.title}`,
              quantity: 1,
              unitPrice: job.estimatedCost || 200.0,
            },
          ],
          taxRate: 8,
          discount: 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      alert(`Invoice #${data.invoice.number} created successfully! Total: $${data.invoice.total}`);
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Job Dispatch & Management</h1>
          <p className="text-xs text-gray-400">Dispatch technical jobs, assign technicians, record parts consumption, and generate customer invoices.</p>
        </div>
        <Button variant="emerald" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Dispatch New Job
        </Button>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <CardTitle>Active & Completed Jobs</CardTitle>
          <Badge variant="purple">{jobs.length} Total Jobs</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading jobs...</p>
        ) : (
          <div className="divide-y divide-ubm-dark-700/60">
            {jobs.map((j) => (
              <div key={j.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-ubm-dark-800/40 transition">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center space-x-2">
                    <Badge variant={j.status === "COMPLETED" ? "success" : j.status === "IN_PROGRESS" ? "info" : "warning"}>
                      {j.status}
                    </Badge>
                    <span className="text-xs text-gray-400">Customer: <strong className="text-gray-200">{j.customer.name}</strong></span>
                  </div>

                  <h3 className="text-base font-bold text-white mt-1">{j.title}</h3>
                  {j.description && <p className="text-xs text-gray-400">{j.description}</p>}

                  {j.partsUsedSummary && (
                    <p className="text-xs text-emerald-400 flex items-center font-medium">
                      <Package className="w-3.5 h-3.5 mr-1 inline" />
                      Parts Used: {j.partsUsedSummary}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
                  {/* Assign Technician Selector */}
                  <select
                    value={j.technicianId || ""}
                    onChange={(e) => handleAssignTechnician(j.id, e.target.value)}
                    className="bg-ubm-dark-950 border border-ubm-dark-600 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value="">-- Assign Tech --</option>
                    {technicians.map((t) => (
                      <option key={t.id} value={t.id}>
                        Tech: {t.name}
                      </option>
                    ))}
                  </select>

                  {/* Status Toggle Button */}
                  {j.status !== "COMPLETED" && (
                    <Button variant="outline" size="sm" onClick={() => handleStatusChange(j.id, "IN_PROGRESS")}>
                      Start Job
                    </Button>
                  )}

                  <Button
                    variant="purple"
                    size="sm"
                    onClick={() => {
                      setSelectedJob(j);
                      setPartsModalOpen(true);
                    }}
                  >
                    <Package className="w-3.5 h-3.5 mr-1" />
                    Record Parts
                  </Button>

                  {j.status !== "COMPLETED" && (
                    <Button variant="emerald" size="sm" onClick={() => handleStatusChange(j.id, "COMPLETED")}>
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                      Complete Job
                    </Button>
                  )}

                  {j.status === "COMPLETED" && (
                    <Button variant="emerald" size="sm" onClick={() => handleCreateInvoiceForJob(j)}>
                      <DollarSign className="w-3.5 h-3.5 mr-1" />
                      Generate Invoice
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* New Job Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Dispatch New Technical Job">
        <form onSubmit={handleCreateJob} className="space-y-4">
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
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Job Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Compressor Replacement & System Vacuum"
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Assign Technician</label>
              <select
                value={technicianId}
                onChange={(e) => setTechnicianId(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              >
                <option value="">-- Select Field Technician --</option>
                {technicians.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.skills})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Estimated Cost ($)</label>
              <input
                type="number"
                value={estimatedCost}
                onChange={(e) => setEstimatedCost(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Job Instructions & Details</label>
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
              Dispatch Job
            </Button>
          </div>
        </form>
      </Modal>

      {/* Record Parts Used Modal */}
      <Modal
        isOpen={partsModalOpen}
        onClose={() => setPartsModalOpen(false)}
        title={`Record Parts Used for: ${selectedJob?.title}`}
      >
        <form onSubmit={handleConsumeParts} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Select Inventory Item *</label>
            <select
              required
              value={partsItemId}
              onChange={(e) => setPartsItemId(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            >
              <option value="">-- Choose Stock Item --</option>
              {inventoryItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} (In Stock: {item.quantity} | SKU: {item.sku})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Quantity Consumed *</label>
            <input
              type="number"
              min="1"
              required
              value={partsQty}
              onChange={(e) => setPartsQty(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <p className="text-xs text-amber-400 bg-amber-950/40 p-3 rounded-xl border border-amber-800/50">
            Note: Submitting this will automatically reduce inventory stock levels and log audit transactions.
          </p>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setPartsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="purple">
              Consume Parts & Update Stock
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

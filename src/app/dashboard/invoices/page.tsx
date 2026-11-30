"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, CreditCard, Download, DollarSign, FileText } from "lucide-react";

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const [customerId, setCustomerId] = useState("");
  const [itemDesc, setItemDesc] = useState("Full Technical Service & Labor");
  const [unitPrice, setUnitPrice] = useState("350.00");
  const [taxRate, setTaxRate] = useState("8");
  const [discount, setDiscount] = useState("0");

  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState("CARD");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [iRes, cRes] = await Promise.all([fetch("/api/invoices"), fetch("/api/customers")]);
      const iData = await iRes.json();
      const cData = await cRes.json();

      if (iData.invoices) setInvoices(iData.invoices);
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

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId,
          items: [{ description: itemDesc, quantity: 1, unitPrice: parseFloat(unitPrice) }],
          taxRate,
          discount,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setModalOpen(false);
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceId: selectedInvoice.id,
          amount: payAmount,
          paymentMethod: payMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      alert(`Payment recorded! Remaining Due: $${data.newDue}`);
      setPaymentModalOpen(false);
      setPayAmount("");
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Billing & Invoicing</h1>
          <p className="text-xs text-gray-400">Generate customer invoices, auto-calculate taxes & discounts, and record partial/full payments.</p>
        </div>
        <div className="flex space-x-3">
          <a
            href="/api/export?type=invoices"
            className="px-4 py-2 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 text-gray-300 text-xs font-bold hover:text-white flex items-center space-x-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </a>
          <Button variant="emerald" onClick={() => setModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Invoice
          </Button>
        </div>
      </div>

      <Card glow="purple">
        <CardHeader>
          <CardTitle>Customer Invoices</CardTitle>
          <Badge variant="purple">{invoices.length} Total Invoices</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading invoices...</p>
        ) : (
          <div className="divide-y divide-ubm-dark-700/60">
            {invoices.map((inv) => (
              <div key={inv.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-ubm-dark-800/40 transition">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-black text-ubm-emerald font-mono">{inv.number}</span>
                    <Badge variant={inv.status === "PAID" ? "success" : inv.status === "PARTIAL" ? "warning" : "danger"}>
                      {inv.status}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">Customer: {inv.customer.name}</h3>
                  <p className="text-xs text-gray-400">
                    Subtotal: ${inv.subtotal} | Tax: ${inv.tax} | Discount: ${inv.discount}
                  </p>
                </div>

                <div className="flex items-center space-x-4 shrink-0">
                  <div className="text-right">
                    <p className="text-sm font-black text-white">Total: ${inv.total.toFixed(2)}</p>
                    <p className="text-xs text-rose-400 font-semibold">Due: ${inv.dueAmount.toFixed(2)}</p>
                  </div>

                  {inv.dueAmount > 0 && (
                    <Button
                      variant="emerald"
                      size="sm"
                      onClick={() => {
                        setSelectedInvoice(inv);
                        setPayAmount(inv.dueAmount.toString());
                        setPaymentModalOpen(true);
                      }}
                    >
                      <DollarSign className="w-3.5 h-3.5 mr-1" />
                      Add Payment
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* New Invoice Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Customer Invoice">
        <form onSubmit={handleCreateInvoice} className="space-y-4">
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
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Line Item Description *</label>
            <input
              type="text"
              required
              value={itemDesc}
              onChange={(e) => setItemDesc(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Price ($) *</label>
              <input
                type="number"
                step="0.01"
                required
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Tax Rate (%)</label>
              <input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Discount ($)</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Generate & Save Invoice
            </Button>
          </div>
        </form>
      </Modal>

      {/* Record Payment Modal */}
      <Modal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        title={`Add Payment for Invoice #${selectedInvoice?.number}`}
      >
        <form onSubmit={handleRecordPayment} className="space-y-4">
          <div className="p-3 bg-ubm-dark-950 rounded-xl border border-ubm-dark-700 text-xs space-y-1">
            <p className="text-gray-400">Total Invoice Amount: <strong className="text-white">${selectedInvoice?.total}</strong></p>
            <p className="text-rose-400">Remaining Balance Due: <strong>${selectedInvoice?.dueAmount}</strong></p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Payment Amount ($) *</label>
            <input
              type="number"
              step="0.01"
              required
              value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Payment Method</label>
            <select
              value={payMethod}
              onChange={(e) => setPayMethod(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            >
              <option value="CARD">Credit / Debit Card</option>
              <option value="CASH">Cash</option>
              <option value="BANK_TRANSFER">Bank Wire / Transfer</option>
              <option value="ONLINE">Online Portal</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setPaymentModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Record Payment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

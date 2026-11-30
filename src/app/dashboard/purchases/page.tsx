"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, ShoppingBag, Truck, PackageCheck, ArrowUpRight } from "lucide-react";

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [supplierId, setSupplierId] = useState("");
  const [itemId, setItemId] = useState("");
  const [quantity, setQuantity] = useState("10");
  const [unitCost, setUnitCost] = useState("25.00");
  const [notes, setNotes] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pRes, sRes, iRes] = await Promise.all([
        fetch("/api/purchases"),
        fetch("/api/suppliers"),
        fetch("/api/inventory"),
      ]);

      const pData = await pRes.json();
      const sData = await sRes.json();
      const iData = await iRes.json();

      if (pData.purchases) setPurchases(pData.purchases);
      if (sData.suppliers) setSuppliers(sData.suppliers);
      if (iData.items) setItems(iData.items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreatePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supplierId,
          items: [{ itemId, quantity: parseInt(quantity), unitCost: parseFloat(unitCost) }],
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      alert("Purchase Order created! Stock quantity automatically increased.");
      setModalOpen(false);
      fetchData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Purchase Orders & Stock Receiving</h1>
          <p className="text-xs text-gray-400">Order parts from suppliers. Upon order receipt, inventory stock automatically increases.</p>
        </div>
        <Button variant="emerald" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Purchase Order
        </Button>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <CardTitle>Purchase Orders</CardTitle>
          <Badge variant="purple">{purchases.length} Total Orders</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading purchases...</p>
        ) : (
          <div className="divide-y divide-ubm-dark-700/60">
            {purchases.map((p) => (
              <div key={p.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-ubm-dark-800/40 transition">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-gray-400 font-mono">PO #{p.id.slice(0, 8)}</span>
                    <Badge variant="success">{p.status}</Badge>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">Supplier: {p.supplier.name}</h3>
                  <p className="text-xs text-gray-400">
                    Line Items: {p.items?.map((i: any) => `${i.quantity}x ${i.item?.name}`).join(", ")}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-lg font-black text-ubm-emerald">${p.totalAmount.toFixed(2)}</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">Automated Stock Increase Applied</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Purchase Order">
        <form onSubmit={handleCreatePurchase} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Select Supplier *</label>
            <select
              required
              value={supplierId}
              onChange={(e) => setSupplierId(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            >
              <option value="">-- Choose Vendor / Supplier --</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Select Inventory Item *</label>
            <select
              required
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            >
              <option value="">-- Choose Item to Replenish --</option>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} (Current Qty: {i.quantity})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Order Quantity *</label>
              <input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Unit Cost ($) *</label>
              <input
                type="number"
                step="0.01"
                required
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <p className="text-xs text-emerald-400 bg-ubm-emerald/10 p-3 rounded-xl border border-ubm-emerald/30">
            Automated Workflow: Creating this purchase order will immediately increase stock quantity in Inventory.
          </p>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Receive Purchase & Increase Stock
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

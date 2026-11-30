"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Plus, Package, AlertTriangle, ArrowUpRight, ArrowDownRight, RefreshCw } from "lucide-react";

export default function InventoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [adjustModalOpen, setAdjustModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // New Item State
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("10");
  const [minQuantity, setMinQuantity] = useState("5");
  const [unitCost, setUnitCost] = useState("20.00");
  const [retailPrice, setRetailPrice] = useState("45.00");
  const [category, setCategory] = useState("Parts");

  // Adjustment State
  const [changeType, setChangeType] = useState("STOCK_IN");
  const [adjustQty, setAdjustQty] = useState("5");
  const [adjustNotes, setAdjustNotes] = useState("");

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/inventory");
      const data = await res.json();
      if (data.items) setItems(data.items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, sku, description, quantity, minQuantity, unitCost, retailPrice, category }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setModalOpen(false);
      setName("");
      setSku("");
      setDescription("");
      fetchItems();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleAdjustStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    try {
      const res = await fetch("/api/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "ADJUST_STOCK",
          itemId: selectedItem.id,
          changeType,
          quantity: adjustQty,
          notes: adjustNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      alert(`Stock adjusted! New quantity: ${data.newQuantity}`);
      setAdjustModalOpen(false);
      fetchItems();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Stock Control & Inventory</h1>
          <p className="text-xs text-gray-400">Parts catalog, stock transactions, minimum reorder alerts, and manual stock adjustments.</p>
        </div>
        <Button variant="emerald" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Inventory Item
        </Button>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <CardTitle>Inventory Items & Stock Levels</CardTitle>
          <Badge variant="purple">{items.length} SKUs Listed</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading inventory...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ubm-dark-950 text-gray-400 uppercase font-bold border-b border-ubm-dark-700">
                <tr>
                  <th className="p-3.5">SKU & Item Name</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">In Stock</th>
                  <th className="p-3.5">Unit Cost</th>
                  <th className="p-3.5">Retail Price</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ubm-dark-700/60">
                {items.map((i) => {
                  const isLow = i.quantity <= i.minQuantity;
                  return (
                    <tr key={i.id} className="hover:bg-ubm-dark-800/60 transition">
                      <td className="p-3.5">
                        <div>
                          <p className="font-bold text-white text-sm">{i.name}</p>
                          <span className="text-[10px] text-gray-400 font-mono">SKU: {i.sku}</span>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <Badge variant="info">{i.category}</Badge>
                      </td>
                      <td className="p-3.5">
                        <Badge variant={isLow ? "danger" : "success"}>
                          {i.quantity} Units {isLow && "(LOW STOCK)"}
                        </Badge>
                      </td>
                      <td className="p-3.5 text-gray-300">${i.unitCost.toFixed(2)}</td>
                      <td className="p-3.5 font-bold text-ubm-emerald">${i.retailPrice.toFixed(2)}</td>
                      <td className="p-3.5 text-right">
                        <Button
                          variant="purple"
                          size="sm"
                          onClick={() => {
                            setSelectedItem(i);
                            setAdjustModalOpen(true);
                          }}
                        >
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Adjust Stock
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Create Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add New Inventory Item">
        <form onSubmit={handleCreateItem} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Item Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="HEPA Air Filter"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">SKU / Part Code *</label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="FLT-HEPA-900"
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Initial Qty</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Min Threshold</label>
              <input
                type="number"
                value={minQuantity}
                onChange={(e) => setMinQuantity(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Unit Cost ($)</label>
              <input
                type="number"
                step="0.01"
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Retail Price ($)</label>
              <input
                type="number"
                step="0.01"
                value={retailPrice}
                onChange={(e) => setRetailPrice(e.target.value)}
                className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Save Inventory Item
            </Button>
          </div>
        </form>
      </Modal>

      {/* Adjust Stock Modal */}
      <Modal
        isOpen={adjustModalOpen}
        onClose={() => setAdjustModalOpen(false)}
        title={`Adjust Stock for: ${selectedItem?.name}`}
      >
        <form onSubmit={handleAdjustStock} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Transaction Type</label>
            <select
              value={changeType}
              onChange={(e) => setChangeType(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            >
              <option value="STOCK_IN">Stock In (+ Increase Stock)</option>
              <option value="STOCK_OUT">Stock Out (- Decrease Stock)</option>
              <option value="ADJUSTMENT">Stock Adjustment (Audit Correction)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Quantity</label>
            <input
              type="number"
              min="1"
              required
              value={adjustQty}
              onChange={(e) => setAdjustQty(e.target.value)}
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase mb-1">Adjustment Reason / Notes</label>
            <input
              type="text"
              value={adjustNotes}
              onChange={(e) => setAdjustNotes(e.target.value)}
              placeholder="e.g. Received shipment, damaged part write-off..."
              className="w-full bg-ubm-dark-950 border border-ubm-dark-600 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-ubm-emerald"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="ghost" onClick={() => setAdjustModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="emerald">
              Execute Adjustment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

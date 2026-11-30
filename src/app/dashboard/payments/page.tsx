"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DollarSign, CreditCard, Calendar } from "lucide-react";

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/payments");
      const data = await res.json();
      if (data.payments) setPayments(data.payments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const totalCollected = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Payment Collections</h1>
          <p className="text-xs text-gray-400">Complete transaction history of revenue collections, payment methods, and invoice associations.</p>
        </div>
        <Badge variant="success" size="md">
          Total Collected: ${totalCollected.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </Badge>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <CardTitle>Transactions Log</CardTitle>
          <Badge variant="purple">{payments.length} Payments Recorded</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading payments...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ubm-dark-950 text-gray-400 uppercase font-bold border-b border-ubm-dark-700">
                <tr>
                  <th className="p-3.5">Invoice #</th>
                  <th className="p-3.5">Customer Name</th>
                  <th className="p-3.5">Payment Method</th>
                  <th className="p-3.5">Date & Time</th>
                  <th className="p-3.5 text-right">Amount Paid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ubm-dark-700/60">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-ubm-dark-800/60 transition">
                    <td className="p-3.5 font-bold text-white font-mono">{p.invoice?.number}</td>
                    <td className="p-3.5 text-gray-200">{p.invoice?.customer?.name}</td>
                    <td className="p-3.5">
                      <Badge variant="info">{p.paymentMethod}</Badge>
                    </td>
                    <td className="p-3.5 text-gray-400">{new Date(p.paymentDate).toLocaleString()}</td>
                    <td className="p-3.5 text-right font-extrabold text-ubm-emerald text-sm">
                      +${p.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

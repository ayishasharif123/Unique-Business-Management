"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Download, PieChart, TrendingUp, DollarSign, ArrowUpRight } from "lucide-react";

export default function ReportsPage() {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reports");
      const data = await res.json();
      if (data.metrics) setMetrics(data.metrics);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Financial Reports & Profit Audit</h1>
          <p className="text-xs text-gray-400">
            Formula: Revenue − Parts Cost − Operating Expenses = Net Profit/Loss. Export datasets to CSV or print statements.
          </p>
        </div>
      </div>

      {loading ? (
        <p className="text-xs text-gray-400">Generating report analytics...</p>
      ) : (
        <>
          {/* Main Profit & Loss Breakdown Card */}
          <Card glow="emerald">
            <CardHeader>
              <CardTitle>Profit & Loss Statement (P&L Audit)</CardTitle>
              <Badge variant="purple">FINANCIAL PERFORMANCE</Badge>
            </CardHeader>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-4">
              <div className="p-4 rounded-xl bg-ubm-dark-950 border border-ubm-emerald/30">
                <span className="text-xs font-bold text-gray-400 uppercase">Gross Revenue Collected</span>
                <p className="text-2xl font-black text-ubm-emerald mt-1">
                  ${metrics?.totalRevenue?.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-ubm-dark-950 border border-rose-800/40">
                <span className="text-xs font-bold text-gray-400 uppercase">Operating Expenses</span>
                <p className="text-2xl font-black text-rose-400 mt-1">
                  -${metrics?.totalExpenses?.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-ubm-dark-950 border border-purple-800/40">
                <span className="text-xs font-bold text-gray-400 uppercase">Parts & Purchases Cost</span>
                <p className="text-2xl font-black text-purple-300 mt-1">
                  -${metrics?.totalPurchasesCost?.toFixed(2)}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-br from-ubm-sea to-ubm-dark-900 border border-ubm-emerald shadow-emerald-glow">
                <span className="text-xs font-bold text-emerald-300 uppercase">Calculated Net Profit</span>
                <p className="text-2xl font-black text-white mt-1">
                  ${metrics?.netProfit?.toFixed(2)}
                </p>
              </div>
            </div>
          </Card>

          {/* Export Data System */}
          <Card glow="purple">
            <CardHeader>
              <CardTitle>Export Business Datasets</CardTitle>
              <Badge variant="info">CSV EXPORTS</Badge>
            </CardHeader>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-4">
              <a
                href="/api/export?type=customers"
                className="p-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 hover:border-ubm-emerald text-center transition group"
              >
                <Download className="w-5 h-5 mx-auto text-ubm-emerald mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-white block">Customers CSV</span>
              </a>

              <a
                href="/api/export?type=jobs"
                className="p-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 hover:border-ubm-emerald text-center transition group"
              >
                <Download className="w-5 h-5 mx-auto text-purple-400 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-white block">Jobs CSV</span>
              </a>

              <a
                href="/api/export?type=invoices"
                className="p-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 hover:border-ubm-emerald text-center transition group"
              >
                <Download className="w-5 h-5 mx-auto text-teal-300 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-white block">Invoices CSV</span>
              </a>

              <a
                href="/api/export?type=expenses"
                className="p-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 hover:border-ubm-emerald text-center transition group"
              >
                <Download className="w-5 h-5 mx-auto text-rose-400 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-white block">Expenses CSV</span>
              </a>

              <a
                href="/api/export?type=inventory"
                className="p-4 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 hover:border-ubm-emerald text-center transition group"
              >
                <Download className="w-5 h-5 mx-auto text-pink-400 mb-2 group-hover:scale-110 transition" />
                <span className="text-xs font-bold text-white block">Inventory CSV</span>
              </a>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

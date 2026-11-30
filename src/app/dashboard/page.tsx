import React from "react";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Users,
  Briefcase,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle2,
  PieChart,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default async function DashboardOverviewPage() {
  const session = await getSession();
  const businessId = session?.businessId || "demo-business-001";

  // Fetch Core Metrics
  const customersCount = await db.customer.count({ where: { businessId } });
  const activeJobsCount = await db.job.count({
    where: { businessId, status: { in: ["ASSIGNED", "IN_PROGRESS"] } },
  });
  const pendingJobsCount = await db.job.count({
    where: { businessId, status: "PENDING" },
  });
  const completedJobsCount = await db.job.count({
    where: { businessId, status: "COMPLETED" },
  });

  const payments = await db.payment.findMany({ where: { businessId } });
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

  const expenses = await db.expense.findMany({ where: { businessId } });
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const purchases = await db.purchase.findMany({ where: { businessId } });
  const totalPurchasesCost = purchases.reduce((sum, p) => sum + p.totalAmount, 0);

  const netProfit = totalRevenue - totalExpenses - totalPurchasesCost;

  const invoices = await db.invoice.findMany({ where: { businessId } });
  const outstandingPayments = invoices.reduce((sum, inv) => sum + inv.dueAmount, 0);

  // Today's Appointments
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  const todaysAppointments = await db.appointment.findMany({
    where: {
      businessId,
      appointmentDate: { gte: startOfDay, lte: endOfDay },
    },
    include: { customer: true, technician: true },
  });

  // Low Stock Items (< minQuantity)
  const allItems = await db.inventoryItem.findMany({ where: { businessId } });
  const lowStockItems = allItems.filter((item) => item.quantity <= item.minQuantity);

  // Recent Activity Logs
  const recentLogs = await db.activityLog.findMany({
    where: { businessId },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Dashboard Banner */}
      <div className="bg-gradient-to-r from-[#0F4C45] via-[#17231F] to-[#5B3A70] rounded-3xl p-6 md:p-8 border border-[#19A974]/30 shadow-emerald-glow flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ubm-emerald/20 border border-ubm-emerald/40 text-xs font-semibold text-ubm-emerald mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>REAL-TIME MULTI-TENANT WORKSPACE</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Welcome Back, {session?.name || "Business Owner"}!
          </h1>
          <p className="text-sm text-gray-300 mt-1 max-w-xl">
            Here is your live business operational summary. Revenue, jobs dispatch, stock alerts, and financial performance updated in real-time.
          </p>
        </div>
        <div className="flex gap-3 relative z-10 shrink-0">
          <Link
            href="/dashboard/jobs"
            className="px-5 py-2.5 rounded-xl bg-ubm-emerald text-ubm-dark-950 font-extrabold text-sm hover:bg-ubm-emerald-light shadow-emerald-glow transition flex items-center space-x-2"
          >
            <span>Dispatch New Job</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-ubm-emerald/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 8 Core Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="14.2%"
          isPositive={true}
          icon={DollarSign}
          accentColor="emerald"
        />
        <StatCard
          title="Net Profit / Loss"
          value={`$${netProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="8.5%"
          isPositive={netProfit >= 0}
          icon={TrendingUp}
          accentColor="purple"
        />
        <StatCard
          title="Active & Pending Jobs"
          value={activeJobsCount + pendingJobsCount}
          change="4 new today"
          isPositive={true}
          icon={Briefcase}
          accentColor="sea"
        />
        <StatCard
          title="Total Customers"
          value={customersCount}
          change="12%"
          isPositive={true}
          icon={Users}
          accentColor="plum"
        />
        <StatCard
          title="Operating Expenses"
          value={`$${totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          icon={PieChart}
          accentColor="purple"
        />
        <StatCard
          title="Outstanding Payments"
          value={`$${outstandingPayments.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          icon={Clock}
          accentColor="plum"
        />
        <StatCard
          title="Today's Appointments"
          value={todaysAppointments.length}
          icon={Calendar}
          accentColor="emerald"
        />
        <StatCard
          title="Low Stock Alerts"
          value={lowStockItems.length}
          isPositive={lowStockItems.length === 0}
          icon={AlertTriangle}
          accentColor="sea"
        />
      </div>

      {/* Main Operational Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Financial Analytics & Low Stock Alerts */}
        <div className="lg:col-span-2 space-y-8">
          {/* Revenue vs Expenses vs Profit Breakdown */}
          <Card glow="emerald">
            <CardHeader>
              <div>
                <CardTitle>Financial Summary & Revenue Flow</CardTitle>
                <p className="text-xs text-gray-400 mt-0.5">Calculated: Revenue − Parts Cost − Expenses = Net Profit</p>
              </div>
              <Badge variant="purple">LIVE FINANCIAL AUDIT</Badge>
            </CardHeader>

            <div className="space-y-4">
              {/* Progress bar visual comparison */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1">
                  <span>Gross Revenue ($ {totalRevenue})</span>
                  <span className="text-ubm-emerald">100%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-ubm-dark-700 overflow-hidden">
                  <div className="h-full bg-ubm-emerald rounded-full" style={{ width: "100%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1">
                  <span>Operating Expenses ($ {totalExpenses})</span>
                  <span className="text-purple-300">
                    {totalRevenue > 0 ? ((totalExpenses / totalRevenue) * 100).toFixed(1) : 0}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-ubm-dark-700 overflow-hidden">
                  <div
                    className="h-full bg-ubm-purple rounded-full"
                    style={{
                      width: `${totalRevenue > 0 ? Math.min(100, (totalExpenses / totalRevenue) * 100) : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-300 mb-1">
                  <span>Purchases & Parts Cost ($ {totalPurchasesCost})</span>
                  <span className="text-teal-300">
                    {totalRevenue > 0 ? ((totalPurchasesCost / totalRevenue) * 100).toFixed(1) : 0}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-ubm-dark-700 overflow-hidden">
                  <div
                    className="h-full bg-ubm-sea-light rounded-full"
                    style={{
                      width: `${totalRevenue > 0 ? Math.min(100, (totalPurchasesCost / totalRevenue) * 100) : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-ubm-dark-700/60 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Calculated Net Profit</span>
              <span className="text-xl font-black text-ubm-emerald">
                ${netProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </Card>

          {/* Low Stock Alerts Panel */}
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <CardTitle>Inventory Low Stock Watchlist</CardTitle>
              </div>
              <Link href="/dashboard/inventory" className="text-xs text-ubm-emerald font-bold hover:underline">
                View All Inventory →
              </Link>
            </CardHeader>

            {lowStockItems.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                <CheckCircle2 className="w-8 h-8 text-ubm-emerald mx-auto mb-2 opacity-80" />
                All inventory items are above minimum threshold limits.
              </div>
            ) : (
              <div className="divide-y divide-ubm-dark-700/60">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-white">{item.name}</p>
                      <p className="text-xs text-gray-400">SKU: {item.sku} | Category: {item.category}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="danger">{item.quantity} Remaining</Badge>
                      <p className="text-[10px] text-gray-500 mt-1">Min threshold: {item.minQuantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right Col: Today's Schedule & Activity Stream */}
        <div className="space-y-8">
          {/* Today's Appointments */}
          <Card glow="purple">
            <CardHeader>
              <CardTitle>Today's Appointments</CardTitle>
              <Badge variant="info">{todaysAppointments.length} Scheduled</Badge>
            </CardHeader>

            {todaysAppointments.length === 0 ? (
              <p className="text-xs text-gray-400 py-6 text-center">No appointments scheduled for today.</p>
            ) : (
              <div className="space-y-3">
                {todaysAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="p-3.5 rounded-xl bg-ubm-dark-800 border border-ubm-dark-700 flex flex-col space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-ubm-emerald">
                        {new Date(appt.appointmentDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                      <Badge variant="purple">{appt.status}</Badge>
                    </div>
                    <p className="text-sm font-bold text-white">{appt.title}</p>
                    <p className="text-xs text-gray-400">Customer: {appt.customer.name}</p>
                    {appt.technician && (
                      <p className="text-[11px] text-purple-300">Tech: {appt.technician.name}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Activity Audit Feed */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Audit Trail</CardTitle>
              <Link href="/dashboard/activity-logs" className="text-xs text-ubm-emerald font-bold hover:underline">
                Full Logs →
              </Link>
            </CardHeader>

            <div className="space-y-3">
              {recentLogs.map((log) => (
                <div key={log.id} className="text-xs border-l-2 border-ubm-emerald pl-3 py-1">
                  <p className="font-bold text-white">{log.action}</p>
                  <p className="text-gray-400">{log.details || log.module}</p>
                  <span className="text-[10px] text-gray-500">{new Date(log.createdAt).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

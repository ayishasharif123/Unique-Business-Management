import React from "react";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, Building, Users, Award, DollarSign } from "lucide-react";
import Link from "next/link";

export default async function AdminPage() {
  const session = await getSession();

  if (!session || session.role !== "SUPER_ADMIN") {
    redirect("/auth/login");
  }

  const businesses = await db.business.findMany({
    include: {
      subscriptions: { include: { plan: true } },
      _count: {
        select: {
          businessUsers: true,
          customers: true,
          jobs: true,
          invoices: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const plans = await db.subscriptionPlan.findMany();
  const totalUsersCount = await db.user.count();

  return (
    <div className="min-h-screen bg-[#101817] text-gray-100 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Admin Header */}
        <div className="flex items-center justify-between border-b border-ubm-emerald/20 pb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-ubm-purple/30 border border-ubm-purple/50 text-purple-300">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white">UBM Super Admin SaaS Panel</h1>
              <p className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">
                Multi-Tenant Platform Overview & Plan Control
              </p>
            </div>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-xl bg-ubm-emerald text-ubm-dark-950 font-extrabold text-sm hover:bg-ubm-emerald-light transition"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Global SaaS Platform Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card glow="purple">
            <CardHeader>
              <CardTitle>Total SaaS Business Tenants</CardTitle>
              <Building className="w-6 h-6 text-ubm-emerald" />
            </CardHeader>
            <p className="text-3xl font-black text-white">{businesses.length} Active Businesses</p>
          </Card>

          <Card glow="emerald">
            <CardHeader>
              <CardTitle>Total Platform Users</CardTitle>
              <Users className="w-6 h-6 text-purple-400" />
            </CardHeader>
            <p className="text-3xl font-black text-white">{totalUsersCount} Registered Users</p>
          </Card>

          <Card glow="purple">
            <CardHeader>
              <CardTitle>Subscription Plans</CardTitle>
              <Award className="w-6 h-6 text-teal-300" />
            </CardHeader>
            <p className="text-3xl font-black text-white">{plans.length} Configured Tiers</p>
          </Card>
        </div>

        {/* Tenants List */}
        <Card glow="emerald">
          <CardHeader>
            <CardTitle>Registered Business Tenants</CardTitle>
            <Badge variant="purple">{businesses.length} Total</Badge>
          </CardHeader>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-ubm-dark-950 text-gray-400 uppercase font-bold border-b border-ubm-dark-700">
                <tr>
                  <th className="p-3.5">Business Name</th>
                  <th className="p-3.5">Industry</th>
                  <th className="p-3.5">Active Plan</th>
                  <th className="p-3.5">Users</th>
                  <th className="p-3.5">Customers</th>
                  <th className="p-3.5">Jobs</th>
                  <th className="p-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ubm-dark-700/60">
                {businesses.map((b) => {
                  const sub = b.subscriptions[0];
                  return (
                    <tr key={b.id} className="hover:bg-ubm-dark-800/60 transition">
                      <td className="p-3.5 font-bold text-white text-sm">{b.name}</td>
                      <td className="p-3.5 text-gray-300">{b.type}</td>
                      <td className="p-3.5">
                        <Badge variant="purple">{sub?.plan?.name || "FREE"}</Badge>
                      </td>
                      <td className="p-3.5 text-gray-300">{b._count.businessUsers}</td>
                      <td className="p-3.5 text-gray-300">{b._count.customers}</td>
                      <td className="p-3.5 text-gray-300">{b._count.jobs}</td>
                      <td className="p-3.5 text-right">
                        <Badge variant="success">{b.status}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Subscription Tier Limits & Pricing Management */}
        <Card>
          <CardHeader>
            <CardTitle>SaaS Subscription Plans & Configured Limits</CardTitle>
          </CardHeader>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {plans.map((p) => (
              <div key={p.id} className="p-4 rounded-xl bg-ubm-dark-950 border border-ubm-dark-700 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white">{p.name}</h4>
                  <span className="text-sm font-extrabold text-ubm-emerald">${p.price}/mo</span>
                </div>
                <p className="text-xs text-gray-400">User Limit: {p.userLimit}</p>
                <p className="text-xs text-gray-400">Customer Limit: {p.customerLimit}</p>
                <p className="text-xs text-gray-400">Job Limit: {p.jobLimit}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

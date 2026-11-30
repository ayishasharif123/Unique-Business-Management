"use client";

import React from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Sparkles, Shield, Award } from "lucide-react";

export default function SubscriptionPage() {
  const plans = [
    {
      name: "FREE",
      price: "$0",
      limits: "2 Users • 20 Customers • 15 Jobs",
      features: ["Basic CRM", "Job Dispatching", "Invoicing"],
      isCurrent: false,
    },
    {
      name: "PROFESSIONAL",
      price: "$79/mo",
      limits: "15 Users • 500 Customers • 300 Jobs",
      features: [
        "Automated Stock Decrease & Purchase Stock Increase",
        "PDF & CSV Reports Export",
        "Technician Dispatch & Performance",
        "Low Inventory Alerts",
      ],
      isCurrent: true,
    },
    {
      name: "BUSINESS",
      price: "$199/mo",
      limits: "50 Users • 2,500 Customers • 2,000 Jobs",
      features: ["Unlimited Analytics", "Multi-Branch Support", "Custom Roles"],
      isCurrent: false,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white">SaaS Subscription & Plan Limits</h1>
        <p className="text-xs text-gray-400">View active subscription tier, entity usage thresholds, and upgrade options.</p>
      </div>

      <Card glow="emerald">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <Award className="w-6 h-6 text-ubm-emerald" />
            <div>
              <CardTitle>Active Tenant Plan: PROFESSIONAL</CardTitle>
              <p className="text-xs text-gray-400">Billing Cycle: Renews annually • Active status</p>
            </div>
          </div>
          <Badge variant="success">ACTIVE TIER</Badge>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p, i) => (
          <Card key={i} glow={p.isCurrent ? "emerald" : "none"} className={p.isCurrent ? "border-2 border-ubm-emerald" : ""}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-white">{p.name}</h3>
              {p.isCurrent && <Badge variant="success">Current Plan</Badge>}
            </div>

            <p className="text-2xl font-black text-ubm-emerald mb-3">{p.price}</p>
            <p className="text-xs font-semibold text-gray-300 pb-3 border-b border-ubm-dark-700">{p.limits}</p>

            <ul className="space-y-2.5 my-4">
              {p.features.map((f, idx) => (
                <li key={idx} className="text-xs text-gray-300 flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-ubm-emerald shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <Button variant={p.isCurrent ? "emerald" : "outline"} className="w-full mt-4">
              {p.isCurrent ? "Active Plan" : "Upgrade Plan"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { db } from "@/lib/db";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  let businessName = "Unique Business Workspace";
  if (session.businessId) {
    const biz = await db.business.findUnique({
      where: { id: session.businessId },
      select: { name: true },
    });
    if (biz) businessName = biz.name;
  }

  return (
    <div className="min-h-screen bg-[#101817] text-gray-100 flex font-sans">
      {/* Collapsible Sidebar */}
      <Sidebar userRole={session.role} businessName={businessName} />

      {/* Main Container */}
      <div className="flex-1 ml-64 transition-all duration-300 flex flex-col min-w-0">
        {/* Top Header */}
        <Header userName={session.name} userRole={session.role} businessName={businessName} />

        {/* Dynamic Page Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <Breadcrumbs />
          {children}
        </main>
      </div>
    </div>
  );
}

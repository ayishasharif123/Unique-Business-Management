import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAuth } from "@/lib/tenant";

export async function GET() {
  try {
    const session = await requireAuth();
    if (session.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Access denied. Super Admin role required." }, { status: 403 });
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
    const totalUsers = await db.user.count();

    return NextResponse.json({
      success: true,
      stats: {
        totalTenants: businesses.length,
        totalUsers,
        totalPlans: plans.length,
      },
      businesses,
      plans,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Admin request failed" }, { status: 400 });
  }
}

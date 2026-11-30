import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();

    // 1. Total Payments (Revenue)
    const payments = await db.payment.findMany({
      where: { businessId },
    });
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    // 2. Total Expenses
    const expenses = await db.expense.findMany({
      where: { businessId },
    });
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    // 3. Total Purchases Cost
    const purchases = await db.purchase.findMany({
      where: { businessId },
    });
    const totalPurchasesCost = purchases.reduce((sum, p) => sum + p.totalAmount, 0);

    // 4. Profit / Loss
    const netProfit = totalRevenue - totalExpenses - totalPurchasesCost;

    // 5. Outstanding Payments (Unpaid & Partial Invoices)
    const invoices = await db.invoice.findMany({
      where: { businessId },
    });
    const outstandingPayments = invoices.reduce((sum, inv) => sum + inv.dueAmount, 0);

    // 6. Counts
    const totalCustomers = await db.customer.count({ where: { businessId } });
    const activeJobs = await db.job.count({ where: { businessId, status: { in: ["PENDING", "ASSIGNED", "IN_PROGRESS"] } } });
    const completedJobs = await db.job.count({ where: { businessId, status: "COMPLETED" } });
    
    // 7. Today's Appointments
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const todaysAppointmentsCount = await db.appointment.count({
      where: {
        businessId,
        appointmentDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    // 8. Low Stock Items count
    const items = await db.inventoryItem.findMany({ where: { businessId } });
    const lowStockCount = items.filter((i) => i.quantity <= i.minQuantity).length;

    return NextResponse.json({
      success: true,
      metrics: {
        totalRevenue,
        totalExpenses,
        totalPurchasesCost,
        netProfit,
        outstandingPayments,
        totalCustomers,
        activeJobs,
        completedJobs,
        todaysAppointmentsCount,
        lowStockCount,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch report data" }, { status: 400 });
  }
}

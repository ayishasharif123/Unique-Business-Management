import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant } from "@/lib/tenant";
import { convertToCSV } from "@/lib/export";

export async function GET(req: Request) {
  try {
    const { businessId } = await requireTenant();
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "customers"; // customers, jobs, invoices, expenses, inventory

    let data: any[] = [];

    if (type === "customers") {
      data = await db.customer.findMany({ where: { businessId } });
    } else if (type === "jobs") {
      data = await db.job.findMany({ where: { businessId } });
    } else if (type === "invoices") {
      data = await db.invoice.findMany({ where: { businessId } });
    } else if (type === "expenses") {
      data = await db.expense.findMany({ where: { businessId } });
    } else if (type === "inventory") {
      data = await db.inventoryItem.findMany({ where: { businessId } });
    }

    const csvContent = convertToCSV(data);

    return new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="ubm-${type}-export.csv"`,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to export data" }, { status: 400 });
  }
}

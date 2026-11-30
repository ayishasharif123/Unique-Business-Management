import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const invoices = await db.invoice.findMany({
      where: { businessId },
      include: {
        customer: true,
        job: true,
        items: true,
        payments: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, invoices });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch invoices" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { customerId, jobId, items, taxRate = 8, discount = 0, dueDateDays = 14 } = await req.json();

    if (!customerId || !items || items.length === 0) {
      return NextResponse.json({ error: "Customer and Line Items required" }, { status: 400 });
    }

    let subtotal = 0;
    const invoiceItemsData = [];

    for (const item of items) {
      const totalPrice = item.quantity * item.unitPrice;
      subtotal += totalPrice;
      invoiceItemsData.push({
        serviceId: item.serviceId || null,
        itemId: item.itemId || null,
        description: item.description,
        quantity: parseInt(item.quantity) || 1,
        unitPrice: parseFloat(item.unitPrice),
        totalPrice,
      });
    }

    const calculatedTax = (subtotal * (parseFloat(taxRate) || 0)) / 100;
    const total = Math.max(0, subtotal + calculatedTax - parseFloat(discount || 0));

    const invoiceCount = await db.invoice.count({ where: { businessId } });
    const invoiceNumber = `UBM-INV-${new Date().getFullYear()}-${String(invoiceCount + 1).padStart(4, "0")}`;

    const dueDate = new Date(Date.now() + parseInt(dueDateDays) * 24 * 60 * 60 * 1000);

    const invoice = await db.invoice.create({
      data: {
        businessId,
        customerId,
        jobId: jobId || null,
        number: invoiceNumber,
        subtotal,
        tax: calculatedTax,
        discount: parseFloat(discount) || 0,
        total,
        paidAmount: 0.0,
        dueAmount: total,
        status: "UNPAID",
        dueDate,
        items: {
          create: invoiceItemsData,
        },
      },
    });

    await logActivity(businessId, session.id, "Generated Invoice", "Invoices", `Invoice #${invoiceNumber}, Total: $${total}`);

    return NextResponse.json({ success: true, invoice });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create invoice" }, { status: 400 });
  }
}

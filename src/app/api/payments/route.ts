import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const payments = await db.payment.findMany({
      where: { businessId },
      include: {
        invoice: { include: { customer: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, payments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch payments" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { invoiceId, amount, paymentMethod, notes } = await req.json();

    const payAmount = parseFloat(amount);

    if (!invoiceId || isNaN(payAmount) || payAmount <= 0) {
      return NextResponse.json({ error: "Valid Invoice and Payment Amount required" }, { status: 400 });
    }

    const invoice = await db.invoice.findFirst({
      where: { id: invoiceId, businessId },
    });

    if (!invoice) return NextResponse.json({ error: "Invoice not found" }, { status: 404 });

    const newPaid = invoice.paidAmount + payAmount;
    const newDue = Math.max(0, invoice.total - newPaid);
    const newStatus = newDue === 0 ? "PAID" : "PARTIAL";

    const payment = await db.payment.create({
      data: {
        businessId,
        invoiceId,
        amount: payAmount,
        paymentMethod: paymentMethod || "CASH",
        notes: notes || null,
      },
    });

    await db.invoice.update({
      where: { id: invoiceId },
      data: {
        paidAmount: newPaid,
        dueAmount: newDue,
        status: newStatus,
      },
    });

    // Update Customer Total Spent
    await db.customer.update({
      where: { id: invoice.customerId },
      data: {
        totalSpent: { increment: payAmount },
      },
    });

    await logActivity(
      businessId,
      session.id,
      "Recorded Payment",
      "Payments",
      `Invoice #${invoice.number}, Amount: $${payAmount}`
    );

    return NextResponse.json({ success: true, payment, newDue, newStatus });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to process payment" }, { status: 400 });
  }
}

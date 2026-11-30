import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const suppliers = await db.supplier.findMany({
      where: { businessId },
      include: { purchases: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, suppliers });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch suppliers" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { name, contact, email, phone, address } = await req.json();

    if (!name) return NextResponse.json({ error: "Supplier name is required" }, { status: 400 });

    const supplier = await db.supplier.create({
      data: {
        businessId,
        name,
        contact: contact || null,
        email: email || null,
        phone: phone || null,
        address: address || null,
      },
    });

    await logActivity(businessId, session.id, "Added Supplier", "Suppliers", `Name: ${name}`);

    return NextResponse.json({ success: true, supplier });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to add supplier" }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity, checkSubscriptionLimits } from "@/lib/tenant";

export async function GET(req: Request) {
  try {
    const { businessId } = await requireTenant();
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query") || "";

    const customers = await db.customer.findMany({
      where: {
        businessId,
        OR: query
          ? [
              { name: { contains: query } },
              { email: { contains: query } },
              { phone: { contains: query } },
            ]
          : undefined,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, customers });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch customers" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    await checkSubscriptionLimits(businessId, "customers");

    const { name, email, phone, address, notes } = await req.json();

    if (!name || !phone) {
      return NextResponse.json({ error: "Customer Name and Phone are required" }, { status: 400 });
    }

    const customer = await db.customer.create({
      data: {
        businessId,
        name,
        email: email || null,
        phone,
        address: address || null,
        notes: notes || null,
      },
    });

    await logActivity(businessId, session.id, "Created Customer", "Customers", `Customer: ${customer.name}`);

    return NextResponse.json({ success: true, customer });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create customer" }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { id, name, email, phone, address, notes } = await req.json();

    const customer = await db.customer.updateMany({
      where: { id, businessId },
      data: { name, email, phone, address, notes },
    });

    await logActivity(businessId, session.id, "Updated Customer", "Customers", `ID: ${id}`);

    return NextResponse.json({ success: true, customer });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update customer" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await db.customer.deleteMany({
      where: { id, businessId },
    });

    await logActivity(businessId, session.id, "Deleted Customer", "Customers", `ID: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete customer" }, { status: 400 });
  }
}

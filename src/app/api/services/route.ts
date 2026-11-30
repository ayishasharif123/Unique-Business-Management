import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const services = await db.service.findMany({
      where: { businessId },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, services });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch services" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { name, description, price, durationMinutes, category } = await req.json();

    if (!name || price === undefined) {
      return NextResponse.json({ error: "Service Name and Price are required" }, { status: 400 });
    }

    const service = await db.service.create({
      data: {
        businessId,
        name,
        description: description || null,
        price: parseFloat(price),
        durationMinutes: parseInt(durationMinutes) || 60,
        category: category || "General",
      },
    });

    await logActivity(businessId, session.id, "Created Service", "Services", `Service: ${service.name}`);

    return NextResponse.json({ success: true, service });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create service" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await db.service.deleteMany({
      where: { id, businessId },
    });

    await logActivity(businessId, session.id, "Deleted Service", "Services", `ID: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete service" }, { status: 400 });
  }
}

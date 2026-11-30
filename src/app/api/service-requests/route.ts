import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const serviceRequests = await db.serviceRequest.findMany({
      where: { businessId },
      include: { customer: true, service: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, serviceRequests });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch requests" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { customerId, serviceId, title, description, priority } = await req.json();

    if (!customerId || !title) {
      return NextResponse.json({ error: "Customer and Title are required" }, { status: 400 });
    }

    const request = await db.serviceRequest.create({
      data: {
        businessId,
        customerId,
        serviceId: serviceId || null,
        title,
        description: description || null,
        priority: priority || "MEDIUM",
        status: "PENDING",
      },
    });

    await logActivity(businessId, session.id, "Created Service Request", "Service Requests", `Title: ${title}`);

    return NextResponse.json({ success: true, request });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create request" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { id, status } = await req.json();

    await db.serviceRequest.updateMany({
      where: { id, businessId },
      data: { status },
    });

    await logActivity(businessId, session.id, "Updated Request Status", "Service Requests", `Status: ${status}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update request" }, { status: 400 });
  }
}

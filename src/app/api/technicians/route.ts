import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const technicians = await db.technician.findMany({
      where: { businessId },
      include: {
        jobs: {
          select: { id: true, status: true, title: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, technicians });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch technicians" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { name, email, phone, skills } = await req.json();

    if (!name || !phone) {
      return NextResponse.json({ error: "Technician Name and Phone are required" }, { status: 400 });
    }

    const technician = await db.technician.create({
      data: {
        businessId,
        name,
        email: email || null,
        phone,
        skills: skills || null,
        status: "ACTIVE",
      },
    });

    await logActivity(businessId, session.id, "Added Technician", "Technicians", `Name: ${name}`);

    return NextResponse.json({ success: true, technician });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create technician" }, { status: 400 });
  }
}

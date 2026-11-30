import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const appointments = await db.appointment.findMany({
      where: { businessId },
      include: {
        customer: true,
        technician: true,
        job: true,
      },
      orderBy: { appointmentDate: "asc" },
    });
    return NextResponse.json({ success: true, appointments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch appointments" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { customerId, technicianId, jobId, title, appointmentDate, notes } = await req.json();

    if (!customerId || !title || !appointmentDate) {
      return NextResponse.json({ error: "Customer, Title, and Date are required" }, { status: 400 });
    }

    const appointment = await db.appointment.create({
      data: {
        businessId,
        customerId,
        technicianId: technicianId || null,
        jobId: jobId || null,
        title,
        appointmentDate: new Date(appointmentDate),
        notes: notes || null,
        status: "SCHEDULED",
      },
    });

    await logActivity(businessId, session.id, "Scheduled Appointment", "Appointments", `Title: ${title}`);

    return NextResponse.json({ success: true, appointment });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to schedule appointment" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { id, status, notes } = await req.json();

    await db.appointment.updateMany({
      where: { id, businessId },
      data: { status, notes },
    });

    await logActivity(businessId, session.id, "Updated Appointment", "Appointments", `ID: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update appointment" }, { status: 400 });
  }
}

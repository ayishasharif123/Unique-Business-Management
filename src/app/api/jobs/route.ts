import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity, checkSubscriptionLimits } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const jobs = await db.job.findMany({
      where: { businessId },
      include: {
        customer: true,
        technician: true,
        service: true,
        serviceRequest: true,
        invoices: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, jobs });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch jobs" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    await checkSubscriptionLimits(businessId, "jobs");

    const {
      customerId,
      technicianId,
      serviceId,
      serviceRequestId,
      title,
      description,
      priority,
      estimatedCost,
    } = await req.json();

    if (!customerId || !title) {
      return NextResponse.json({ error: "Customer and Job Title are required" }, { status: 400 });
    }

    const job = await db.job.create({
      data: {
        businessId,
        customerId,
        technicianId: technicianId || null,
        serviceId: serviceId || null,
        serviceRequestId: serviceRequestId || null,
        title,
        description: description || null,
        priority: priority || "MEDIUM",
        estimatedCost: parseFloat(estimatedCost) || 0.0,
        status: technicianId ? "ASSIGNED" : "PENDING",
      },
    });

    if (serviceRequestId) {
      await db.serviceRequest.updateMany({
        where: { id: serviceRequestId, businessId },
        data: { status: "IN_PROGRESS" },
      });
    }

    await logActivity(businessId, session.id, "Created Job", "Jobs", `Job: ${job.title}`);

    return NextResponse.json({ success: true, job });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create job" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { id, technicianId, status, partsUsedItemId, partsQuantity } = await req.json();

    const existingJob = await db.job.findFirst({
      where: { id, businessId },
    });

    if (!existingJob) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    const updateData: any = {};
    if (technicianId !== undefined) updateData.technicianId = technicianId;
    if (status) {
      updateData.status = status;
      if (status === "COMPLETED") {
        updateData.completedAt = new Date();
      }
    }

    // Handle parts usage automation (Auto Decrease Stock)
    if (partsUsedItemId && partsQuantity > 0) {
      const item = await db.inventoryItem.findFirst({
        where: { id: partsUsedItemId, businessId },
      });

      if (item) {
        const newQty = Math.max(0, item.quantity - partsQuantity);
        await db.inventoryItem.update({
          where: { id: item.id },
          data: { quantity: newQty },
        });

        await db.inventoryTransaction.create({
          data: {
            businessId,
            itemId: item.id,
            type: "JOB_USAGE",
            quantityChange: -partsQuantity,
            unitCost: item.unitCost,
            notes: `Used in Job: ${existingJob.title}`,
          },
        });

        // Check Low Stock threshold alert
        if (newQty <= item.minQuantity) {
          await db.notification.create({
            data: {
              businessId,
              title: "Low Inventory Alert",
              message: `Item '${item.name}' stock is low (${newQty} remaining, min threshold: ${item.minQuantity})`,
              type: "ALERT",
            },
          });
        }

        updateData.partsUsedSummary = `${partsQuantity}x ${item.name}`;
      }
    }

    await db.job.update({
      where: { id },
      data: updateData,
    });

    await logActivity(
      businessId,
      session.id,
      "Updated Job",
      "Jobs",
      `Job ID: ${id}, Status: ${status || "Updated"}`
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update job" }, { status: 400 });
  }
}

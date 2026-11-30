import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const reviews = await db.review.findMany({
      where: { businessId },
      include: { customer: true, job: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, reviews });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch reviews" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { customerId, jobId, rating, comment } = await req.json();

    if (!customerId || !rating) {
      return NextResponse.json({ error: "Customer and Rating are required" }, { status: 400 });
    }

    const review = await db.review.create({
      data: {
        businessId,
        customerId,
        jobId: jobId || null,
        rating: parseInt(rating),
        comment: comment || null,
      },
    });

    await logActivity(businessId, session.id, "Added Review", "Reviews", `Rating: ${rating}/5`);

    return NextResponse.json({ success: true, review });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to post review" }, { status: 400 });
  }
}

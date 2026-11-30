import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const {
      businessName,
      businessType,
      logo,
      phone,
      email,
      address,
      currency,
      workingDays,
      workingHours,
    } = await req.json();

    if (!businessName) {
      return NextResponse.json({ error: "Business name is required" }, { status: 400 });
    }

    const business = await db.business.create({
      data: {
        name: businessName,
        type: businessType || "General Service",
        logo: logo || null,
        phone: phone || null,
        email: email || null,
        address: address || null,
        currency: currency || "USD",
        workingDays: workingDays || "Mon-Fri",
        workingHours: workingHours || "09:00 - 18:00",
      },
    });

    await db.businessUser.create({
      data: {
        businessId: business.id,
        userId: session.id,
        role: "BUSINESS_OWNER",
      },
    });

    const defaultPlan = await db.subscriptionPlan.findFirst({
      where: { name: "FREE" },
    });

    if (defaultPlan) {
      await db.subscription.create({
        data: {
          businessId: business.id,
          planId: defaultPlan.id,
          status: "ACTIVE",
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days trial/free
        },
      });
    }

    await setSessionCookie({
      ...session,
      businessId: business.id,
    });

    return NextResponse.json({
      success: true,
      businessId: business.id,
    });
  } catch (error: any) {
    console.error("Onboarding API error:", error);
    return NextResponse.json({ error: "Onboarding failed" }, { status: 500 });
  }
}

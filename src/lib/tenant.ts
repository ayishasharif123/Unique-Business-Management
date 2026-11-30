import { getSession, SessionUser } from "./auth";
import { db } from "./db";

export async function requireAuth(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

export async function requireTenant(): Promise<{ session: SessionUser; businessId: string }> {
  const session = await requireAuth();
  if (!session.businessId && session.role !== "SUPER_ADMIN") {
    throw new Error("BUSINESS_NOT_FOUND");
  }
  return {
    session,
    businessId: session.businessId || "",
  };
}

export async function logActivity(
  businessId: string,
  userId: string | undefined,
  action: string,
  module: string,
  details?: string
) {
  try {
    await db.activityLog.create({
      data: {
        businessId,
        userId,
        action,
        module,
        details,
      },
    });
  } catch (error) {
    console.error("Failed to write activity log:", error);
  }
}

export async function checkSubscriptionLimits(businessId: string, entity: "users" | "customers" | "jobs") {
  const subscription = await db.subscription.findFirst({
    where: { businessId, status: "ACTIVE" },
    include: { plan: true },
  });

  if (!subscription) return true; // Default allowed if no active limit set

  const plan = subscription.plan;
  if (entity === "users") {
    const userCount = await db.businessUser.count({ where: { businessId } });
    if (userCount >= plan.userLimit) {
      throw new Error(`Plan limit reached: Maximum ${plan.userLimit} users allowed on ${plan.name} plan.`);
    }
  } else if (entity === "customers") {
    const customerCount = await db.customer.count({ where: { businessId } });
    if (customerCount >= plan.customerLimit) {
      throw new Error(`Plan limit reached: Maximum ${plan.customerLimit} customers allowed on ${plan.name} plan.`);
    }
  } else if (entity === "jobs") {
    const jobCount = await db.job.count({ where: { businessId } });
    if (jobCount >= plan.jobLimit) {
      throw new Error(`Plan limit reached: Maximum ${plan.jobLimit} jobs allowed on ${plan.name} plan.`);
    }
  }

  return true;
}

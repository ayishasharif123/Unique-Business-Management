const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const db = new PrismaClient();

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function main() {
  console.log("Running UBM database seeder...");

  // Subscription Plans
  const plans = [
    {
      name: "FREE",
      price: 0,
      userLimit: 2,
      customerLimit: 20,
      jobLimit: 15,
      storageMb: 250,
      features: "Basic CRM, Job Tracking, Up to 20 Customers, Up to 15 Jobs",
    },
    {
      name: "BASIC",
      price: 29,
      userLimit: 5,
      customerLimit: 100,
      jobLimit: 75,
      storageMb: 1000,
      features: "Complete CRM, Inventory Management, Billing & Invoicing, Email Support",
    },
    {
      name: "PROFESSIONAL",
      price: 79,
      userLimit: 15,
      customerLimit: 500,
      jobLimit: 300,
      storageMb: 5000,
      features: "Advanced Reports, CSV/PDF Export, Stock Alerts, Technician Dashboard, Priority Support",
    },
    {
      name: "BUSINESS",
      price: 199,
      userLimit: 50,
      customerLimit: 2500,
      jobLimit: 2000,
      storageMb: 20000,
      features: "Unlimited Analytics, Multi-Branch Support, Dedicated Account Manager, Custom Roles",
    },
  ];

  for (const plan of plans) {
    await db.subscriptionPlan.upsert({
      where: { name: plan.name },
      update: plan,
      create: plan,
    });
  }

  // Super Admin
  const adminPassword = await hashPassword(process.env.SEED_ADMIN_PASSWORD || "AdminSecurePass!2026");
  await db.user.upsert({
    where: { email: "admin@ubm.com" },
    update: { passwordHash: adminPassword },
    create: {
      email: "admin@ubm.com",
      passwordHash: adminPassword,
      name: "UBM Super Admin",
      role: "SUPER_ADMIN",
      phone: "+1 800 555 0199",
    },
  });

  // Demo Business
  const demoBusiness = await db.business.upsert({
    where: { id: "demo-business-001" },
    update: {},
    create: {
      id: "demo-business-001",
      name: "Unique Auto & Tech Solutions",
      type: "Auto Repair & HVAC Services",
      email: "info@uniqueautotech.com",
      phone: "+1 555 012 3456",
      address: "100 Grand Executive Ave, Suite 400",
      currency: "USD",
      workingDays: "Mon-Sat",
      workingHours: "08:00 - 18:00",
      status: "ACTIVE",
    },
  });

  // Demo Business Owner
  const ownerPassword = await hashPassword(process.env.SEED_OWNER_PASSWORD || "OwnerSecurePass!2026");
  const ownerUser = await db.user.upsert({
    where: { email: "owner@ubm.com" },
    update: { passwordHash: ownerPassword },
    create: {
      email: "owner@ubm.com",
      passwordHash: ownerPassword,
      name: "Sarah Jenkins",
      role: "BUSINESS_OWNER",
      phone: "+1 555 987 6543",
    },
  });

  await db.businessUser.upsert({
    where: {
      businessId_userId: {
        businessId: demoBusiness.id,
        userId: ownerUser.id,
      },
    },
    update: {},
    create: {
      businessId: demoBusiness.id,
      userId: ownerUser.id,
      role: "BUSINESS_OWNER",
    },
  });

  // Subscription
  const proPlan = await db.subscriptionPlan.findUnique({ where: { name: "PROFESSIONAL" } });
  if (proPlan) {
    const existingSub = await db.subscription.findFirst({
      where: { businessId: demoBusiness.id },
    });
    if (!existingSub) {
      await db.subscription.create({
        data: {
          businessId: demoBusiness.id,
          planId: proPlan.id,
          status: "ACTIVE",
          startDate: new Date(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        },
      });
    }
  }

  // Demo Technician
  const techUser = await db.user.upsert({
    where: { email: "tech@ubm.com" },
    update: {},
    create: {
      email: "tech@ubm.com",
      passwordHash: ownerPassword,
      name: "Alex Rivera",
      role: "TECHNICIAN",
      phone: "+1 555 444 3322",
    },
  });

  const technician = await db.technician.upsert({
    where: { id: "tech-001" },
    update: {},
    create: {
      id: "tech-001",
      businessId: demoBusiness.id,
      userId: techUser.id,
      name: "Alex Rivera",
      email: "tech@ubm.com",
      phone: "+1 555 444 3322",
      skills: "Electrical Diagnostics, Engine Overhaul, HVAC Tuning",
      status: "ACTIVE",
    },
  });

  // Customers
  const customer1 = await db.customer.upsert({
    where: { id: "cust-001" },
    update: {},
    create: {
      id: "cust-001",
      businessId: demoBusiness.id,
      name: "Robert Sterling",
      email: "robert.sterling@example.com",
      phone: "+1 555 222 1199",
      address: "742 Evergreen Terrace",
      totalSpent: 450.0,
    },
  });

  const customer2 = await db.customer.upsert({
    where: { id: "cust-002" },
    update: {},
    create: {
      id: "cust-002",
      businessId: demoBusiness.id,
      name: "Elena Vance",
      email: "elena.vance@example.com",
      phone: "+1 555 333 4455",
      address: "123 Innovation Drive",
      totalSpent: 1250.0,
    },
  });

  // Services
  const service1 = await db.service.upsert({
    where: { id: "serv-001" },
    update: {},
    create: {
      id: "serv-001",
      businessId: demoBusiness.id,
      name: "Full System Diagnostic & Electrical Inspection",
      description: "Comprehensive multi-point sensor and wiring diagnosis",
      price: 150.0,
      durationMinutes: 90,
      category: "Diagnostics",
    },
  });

  const service2 = await db.service.upsert({
    where: { id: "serv-002" },
    update: {},
    create: {
      id: "serv-002",
      businessId: demoBusiness.id,
      name: "Commercial HVAC Tune-Up & Maintenance",
      description: "Refrigerant check, filter replacement, compressor test",
      price: 300.0,
      durationMinutes: 120,
      category: "HVAC",
    },
  });

  // Inventory Items
  const item1 = await db.inventoryItem.upsert({
    where: { id: "inv-001" },
    update: {},
    create: {
      id: "inv-001",
      businessId: demoBusiness.id,
      name: "Heavy-Duty Synthetic Motor Oil 5W-30 (1 Gal)",
      sku: "OIL-SYN-5W30",
      description: "Premium synthetic engine lubricant",
      quantity: 42,
      minQuantity: 10,
      unitCost: 22.0,
      retailPrice: 45.0,
      category: "Fluids",
    },
  });

  const item2 = await db.inventoryItem.upsert({
    where: { id: "inv-002" },
    update: {},
    create: {
      id: "inv-002",
      businessId: demoBusiness.id,
      name: "Commercial HEPA Air Filter Cartridge",
      sku: "FLT-HEPA-900",
      description: "High-efficiency particulate air filter",
      quantity: 4,
      minQuantity: 5,
      unitCost: 35.0,
      retailPrice: 85.0,
      category: "Filters",
    },
  });

  // Suppliers
  const supplier1 = await db.supplier.upsert({
    where: { id: "sup-001" },
    update: {},
    create: {
      id: "sup-001",
      businessId: demoBusiness.id,
      name: "Apex Auto Parts & Supplies Co.",
      contact: "Marcus Kane",
      email: "orders@apexautoparts.com",
      phone: "+1 800 273 9988",
      address: "500 Logistics Parkway",
    },
  });

  // Service Request, Job & Appointment
  const req1 = await db.serviceRequest.upsert({
    where: { id: "req-001" },
    update: {},
    create: {
      id: "req-001",
      businessId: demoBusiness.id,
      customerId: customer1.id,
      serviceId: service1.id,
      title: "Intermittent Engine Check Light & Battery Alert",
      description: "Customer reports dashboard warning lights coming on while idling.",
      status: "IN_PROGRESS",
      priority: "HIGH",
    },
  });

  const job1 = await db.job.upsert({
    where: { id: "job-001" },
    update: {},
    create: {
      id: "job-001",
      businessId: demoBusiness.id,
      customerId: customer1.id,
      technicianId: technician.id,
      serviceId: service1.id,
      serviceRequestId: req1.id,
      title: "Electrical Inspection & Alternator Diagnostics",
      description: "Diagnosing low charging voltage and replacing faulty relay",
      status: "IN_PROGRESS",
      priority: "HIGH",
      estimatedCost: 250.0,
      actualCost: 195.0,
      partsUsedSummary: "1x Synthetic Oil, 1x Wiring Fuse",
    },
  });

  await db.appointment.upsert({
    where: { id: "appt-001" },
    update: {},
    create: {
      id: "appt-001",
      businessId: demoBusiness.id,
      customerId: customer1.id,
      technicianId: technician.id,
      jobId: job1.id,
      serviceRequestId: req1.id,
      title: "Diagnostic Visit with Robert Sterling",
      appointmentDate: new Date(Date.now() + 2 * 60 * 60 * 1000),
      status: "SCHEDULED",
      notes: "Customer will drop off key at front desk",
    },
  });

  // Invoices & Payments
  const inv1 = await db.invoice.upsert({
    where: { id: "inv-001" },
    update: {},
    create: {
      id: "inv-001",
      businessId: demoBusiness.id,
      customerId: customer2.id,
      number: "UBM-INV-2026-001",
      subtotal: 385.0,
      tax: 30.8,
      discount: 15.8,
      total: 400.0,
      paidAmount: 250.0,
      dueAmount: 150.0,
      status: "PARTIAL",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  await db.payment.upsert({
    where: { id: "pay-001" },
    update: {},
    create: {
      id: "pay-001",
      businessId: demoBusiness.id,
      invoiceId: inv1.id,
      amount: 250.0,
      paymentMethod: "CARD",
      notes: "Initial deposit paid via Credit Card",
    },
  });

  // Expenses
  const expCat1 = await db.expenseCategory.upsert({
    where: { id: "exp-cat-001" },
    update: {},
    create: {
      id: "exp-cat-001",
      businessId: demoBusiness.id,
      name: "Shop Utilities & Facilities",
    },
  });

  await db.expense.upsert({
    where: { id: "exp-001" },
    update: {},
    create: {
      id: "exp-001",
      businessId: demoBusiness.id,
      categoryId: expCat1.id,
      title: "Workshop Power & High-Voltage Electric Bill",
      amount: 420.0,
      notes: "Monthly electric bill for hoist machinery and compressors",
    },
  });

  // Notification & Review
  await db.notification.upsert({
    where: { id: "notif-001" },
    update: {},
    create: {
      id: "notif-001",
      businessId: demoBusiness.id,
      userId: ownerUser.id,
      title: "Low Inventory Alert",
      message: "Commercial HEPA Air Filter Cartridge is below minimum threshold (4 left, min 5)",
      type: "ALERT",
    },
  });

  await db.review.upsert({
    where: { id: "rev-001" },
    update: {},
    create: {
      id: "rev-001",
      businessId: demoBusiness.id,
      customerId: customer2.id,
      jobId: job1.id,
      rating: 5,
      comment: "Exceptional speed and technical expertise! Clean workshop and transparent pricing.",
    },
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const purchases = await db.purchase.findMany({
      where: { businessId },
      include: {
        supplier: true,
        items: { include: { item: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, purchases });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch purchases" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { supplierId, items, notes } = await req.json(); // items: [{ itemId, quantity, unitCost }]

    if (!supplierId || !items || items.length === 0) {
      return NextResponse.json({ error: "Supplier and line items are required" }, { status: 400 });
    }

    let totalAmount = 0;
    const purchaseItemsData = [];

    for (const line of items) {
      const lineCost = line.quantity * line.unitCost;
      totalAmount += lineCost;
      purchaseItemsData.push({
        itemId: line.itemId,
        quantity: parseInt(line.quantity),
        unitCost: parseFloat(line.unitCost),
        totalCost: lineCost,
      });
    }

    const purchase = await db.purchase.create({
      data: {
        businessId,
        supplierId,
        totalAmount,
        notes: notes || null,
        status: "RECEIVED",
        items: {
          create: purchaseItemsData,
        },
      },
    });

    // AUTOMATED INVENTORY INCREASE UPON PURCHASE RECEIPT
    for (const line of items) {
      const invItem = await db.inventoryItem.findFirst({
        where: { id: line.itemId, businessId },
      });

      if (invItem) {
        const newQty = invItem.quantity + parseInt(line.quantity);
        await db.inventoryItem.update({
          where: { id: invItem.id },
          data: { quantity: newQty },
        });

        await db.inventoryTransaction.create({
          data: {
            businessId,
            itemId: invItem.id,
            type: "STOCK_IN",
            quantityChange: parseInt(line.quantity),
            unitCost: parseFloat(line.unitCost),
            notes: `Purchase Order Received (PO #${purchase.id.slice(0, 8)})`,
          },
        });
      }
    }

    await logActivity(businessId, session.id, "Created Purchase Order", "Purchases", `Amount: $${totalAmount}`);

    return NextResponse.json({ success: true, purchase });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create purchase" }, { status: 400 });
  }
}

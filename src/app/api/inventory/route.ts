import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const items = await db.inventoryItem.findMany({
      where: { businessId },
      include: {
        transactions: {
          take: 5,
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, items });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch inventory" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const body = await req.json();

    // Check if it's a Stock Adjustment request or Item creation
    if (body.action === "ADJUST_STOCK") {
      const { itemId, changeType, quantity, notes } = body; // Stock In, Stock Out, Adjustment
      const item = await db.inventoryItem.findFirst({ where: { id: itemId, businessId } });

      if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });

      let qtyChange = parseInt(quantity);
      if (changeType === "STOCK_OUT") qtyChange = -Math.abs(qtyChange);
      else if (changeType === "STOCK_IN") qtyChange = Math.abs(qtyChange);

      const newQty = Math.max(0, item.quantity + qtyChange);

      await db.inventoryItem.update({
        where: { id: itemId },
        data: { quantity: newQty },
      });

      await db.inventoryTransaction.create({
        data: {
          businessId,
          itemId,
          type: changeType,
          quantityChange: qtyChange,
          unitCost: item.unitCost,
          notes: notes || null,
        },
      });

      if (newQty <= item.minQuantity) {
        await db.notification.create({
          data: {
            businessId,
            title: "Low Inventory Alert",
            message: `Item '${item.name}' stock is low (${newQty} left, min threshold ${item.minQuantity})`,
            type: "ALERT",
          },
        });
      }

      await logActivity(businessId, session.id, "Stock Adjustment", "Inventory", `Item: ${item.name}, ${changeType}: ${qtyChange}`);

      return NextResponse.json({ success: true, newQuantity: newQty });
    }

    // New Item Creation
    const { name, sku, description, quantity, minQuantity, unitCost, retailPrice, category } = body;

    if (!name || !sku) {
      return NextResponse.json({ error: "Item Name and SKU are required" }, { status: 400 });
    }

    const item = await db.inventoryItem.create({
      data: {
        businessId,
        name,
        sku,
        description: description || null,
        quantity: parseInt(quantity) || 0,
        minQuantity: parseInt(minQuantity) || 5,
        unitCost: parseFloat(unitCost) || 0.0,
        retailPrice: parseFloat(retailPrice) || 0.0,
        category: category || "General",
      },
    });

    await logActivity(businessId, session.id, "Added Inventory Item", "Inventory", `Item: ${name}`);

    return NextResponse.json({ success: true, item });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to process inventory" }, { status: 400 });
  }
}

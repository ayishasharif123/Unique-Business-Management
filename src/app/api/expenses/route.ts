import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireTenant, logActivity } from "@/lib/tenant";

export async function GET() {
  try {
    const { businessId } = await requireTenant();
    const expenses = await db.expense.findMany({
      where: { businessId },
      include: { category: true },
      orderBy: { date: "desc" },
    });

    const categories = await db.expenseCategory.findMany({
      where: { businessId },
    });

    return NextResponse.json({ success: true, expenses, categories });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch expenses" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { title, amount, categoryId, categoryName, notes, date } = await req.json();

    if (!title || !amount) {
      return NextResponse.json({ error: "Title and Amount are required" }, { status: 400 });
    }

    let finalCategoryId = categoryId;

    if (!finalCategoryId && categoryName) {
      const category = await db.expenseCategory.create({
        data: { businessId, name: categoryName },
      });
      finalCategoryId = category.id;
    }

    const expense = await db.expense.create({
      data: {
        businessId,
        title,
        amount: parseFloat(amount),
        categoryId: finalCategoryId || null,
        notes: notes || null,
        date: date ? new Date(date) : new Date(),
      },
    });

    await logActivity(businessId, session.id, "Recorded Expense", "Expenses", `Title: ${title}, Amount: $${amount}`);

    return NextResponse.json({ success: true, expense });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to record expense" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { session, businessId } = await requireTenant();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    await db.expense.deleteMany({
      where: { id, businessId },
    });

    await logActivity(businessId, session.id, "Deleted Expense", "Expenses", `ID: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete expense" }, { status: 400 });
  }
}

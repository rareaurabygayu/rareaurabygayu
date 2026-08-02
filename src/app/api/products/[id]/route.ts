import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import db from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { name, category, price, stock, imageUrl, images } = await req.json();

    if (!name || !category || price === undefined || stock === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const now = new Date().toISOString();
    
    const finalImageUrl = (images && images.length > 0) ? images[0] : (imageUrl || null);
    const imagesJson = images ? JSON.stringify(images) : null;

    await db.execute({
      sql: "UPDATE Product SET name = ?, category = ?, price = ?, stock = ?, imageUrl = ?, images = ?, updatedAt = ? WHERE id = ?",
      args: [name, category, parseFloat(price), parseInt(stock), finalImageUrl, imagesJson, now, id]
    });

    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/collections");
    revalidatePath("/products");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update product:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    // Remove any OrderItem references first to satisfy FK constraint (onDelete: Restrict)
    await db.execute({
      sql: "DELETE FROM OrderItem WHERE productId = ?",
      args: [id]
    });

    // Now safely hard-delete the product
    await db.execute({
      sql: "DELETE FROM Product WHERE id = ?",
      args: [id]
    });

    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/collections");
    revalidatePath("/products");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete product:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}


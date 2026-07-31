import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await db.execute("SELECT * FROM Product ORDER BY createdAt DESC");
    return NextResponse.json({ products: result.rows });
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, category, price, stock, imageUrl, images } = await req.json();

    if (!name || !category || price === undefined || stock === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();

    const finalImageUrl = (images && images.length > 0) ? images[0] : (imageUrl || null);
    const imagesJson = images ? JSON.stringify(images) : null;

    await db.execute({
      sql: "INSERT INTO Product (id, name, category, price, stock, imageUrl, images, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      args: [id, name, category, parseFloat(price), parseInt(stock), finalImageUrl, imagesJson, now, now]
    });

    return NextResponse.json({ success: true, product: { id, name, category, price, stock, imageUrl } });
  } catch (error) {
    console.error("Failed to create product:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

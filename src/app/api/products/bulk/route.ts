import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { products } = await req.json();

    if (!Array.isArray(products) || products.length === 0) {
      return NextResponse.json({ error: "No products provided" }, { status: 400 });
    }

    const statements = products.map((product: any) => {
      const { name, category, price, stock, imageUrl, images } = product;
      
      const id = crypto.randomUUID();
      const now = new Date().toISOString();
      const finalImageUrl = (images && images.length > 0) ? images[0] : (imageUrl || null);
      const imagesJson = images ? JSON.stringify(images) : null;

      return {
        sql: "INSERT INTO Product (id, name, category, price, stock, imageUrl, images, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        args: [id, name, category, parseFloat(price), parseInt(stock), finalImageUrl, imagesJson, now, now]
      };
    });

    await db.batch(statements);

    return NextResponse.json({ success: true, count: products.length });
  } catch (error) {
    console.error("Failed to bulk create products:", error);
    return NextResponse.json({ error: "Failed to bulk create products" }, { status: 500 });
  }
}

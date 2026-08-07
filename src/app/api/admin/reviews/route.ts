import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/prisma";

// GET all reviews
export async function GET() {
  try {
    const result = await db.execute(`SELECT * FROM "Review" ORDER BY createdAt DESC`);
    return NextResponse.json({ reviews: result.rows });
  } catch (error) {
    console.error("Failed to fetch reviews:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

// POST create a review
export async function POST(req: NextRequest) {
  try {
    const { name, text, image, rating } = await req.json();
    if (!name || !text) {
      return NextResponse.json({ error: "Name and text are required" }, { status: 400 });
    }
    const id = crypto.randomUUID();
    await db.execute({
      sql: `INSERT INTO "Review" (id, name, text, image, rating, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
      args: [id, name, text, image || null, rating ?? 5, new Date().toISOString()],
    });
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Failed to create review:", error);
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}

// PUT update a review
export async function PUT(req: NextRequest) {
  try {
    const { id, name, text, image, rating } = await req.json();
    if (!id) return NextResponse.json({ error: "id is required" }, { status: 400 });
    await db.execute({
      sql: `UPDATE "Review" SET name = ?, text = ?, image = ?, rating = ? WHERE id = ?`,
      args: [name, text, image || null, rating ?? 5, id],
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update review:", error);
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

// DELETE a review
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id is required" }, { status: 400 });
    await db.execute({ sql: `DELETE FROM "Review" WHERE id = ?`, args: [id] });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete review:", error);
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}

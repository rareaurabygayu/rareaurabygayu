import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function GET() {
  try {
    const result = await db.execute(`SELECT * FROM "Review" ORDER BY createdAt DESC`);
    return NextResponse.json({ reviews: result.rows });
  } catch (error) {
    console.error("Failed to fetch reviews:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import db from "@/lib/db";

export const dynamic = "force-dynamic";

// GET /api/site-images — public endpoint, returns flat { [key]: url } map
export async function GET() {
  try {
    const result = await db.execute(
      "SELECT key, url FROM SiteImage"
    );

    const images: Record<string, string> = {};
    for (const row of result.rows) {
      images[String(row.key)] = String(row.url);
    }

    return NextResponse.json(images);
  } catch (error) {
    console.error("Failed to fetch site images:", error);
    // Return empty object so frontend falls back to static defaults
    return NextResponse.json({});
  }
}

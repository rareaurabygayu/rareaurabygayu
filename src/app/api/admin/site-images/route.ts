import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

// GET /api/admin/site-images — return all images grouped by section
export async function GET() {
  try {
    const result = await db.execute(
      "SELECT id, key, url, label, section, updatedAt FROM SiteImage ORDER BY section, key"
    );

    const grouped: Record<string, { id: string; key: string; url: string; label: string; updatedAt: string }[]> = {};
    for (const row of result.rows) {
      const section = String(row.section);
      if (!grouped[section]) grouped[section] = [];
      grouped[section].push({
        id: String(row.id),
        key: String(row.key),
        url: String(row.url),
        label: String(row.label),
        updatedAt: String(row.updatedAt),
      });
    }

    return NextResponse.json(grouped);
  } catch (error) {
    console.error("Failed to fetch site images:", error);
    return NextResponse.json({ error: "Failed to fetch site images" }, { status: 500 });
  }
}

// PUT /api/admin/site-images — update a single image by key
export async function PUT(req: NextRequest) {
  try {
    const { key, url } = await req.json();

    if (!key || !url) {
      return NextResponse.json({ error: "key and url are required" }, { status: 400 });
    }

    const now = new Date().toISOString();
    const result = await db.execute({
      sql: "UPDATE SiteImage SET url = ?, updatedAt = ? WHERE key = ?",
      args: [url, now, key],
    });

    if (result.rowsAffected === 0) {
      return NextResponse.json({ error: "Image key not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, key, url, updatedAt: now });
  } catch (error) {
    console.error("Failed to update site image:", error);
    return NextResponse.json({ error: "Failed to update site image" }, { status: 500 });
  }
}

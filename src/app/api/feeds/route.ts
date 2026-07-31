import { NextResponse } from "next/server";
import { createClient } from "@libsql/client";
import path from "path";

export const dynamic = "force-dynamic";

// Initialize libSQL directly to bypass Prisma Turbopack issues
const dbUrl = process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL || "file:./dev.db";
let absoluteUrl = dbUrl;
if (absoluteUrl.startsWith("file:./")) {
  absoluteUrl = `file:${path.join(process.cwd(), absoluteUrl.replace("file:./", ""))}`;
} else if (absoluteUrl.startsWith("file:") && !absoluteUrl.startsWith("file:/")) {
  absoluteUrl = `file:${path.join(process.cwd(), absoluteUrl.replace("file:", ""))}`;
}

const client = createClient({
  url: absoluteUrl,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export async function GET() {
  try {
    const result = await client.execute("SELECT * FROM InstagramPost ORDER BY createdAt DESC");
    const posts = result.rows.map(row => ({
      id: row.id,
      url: row.url,
      embedCode: row.embedCode,
      videoUrl: row.videoUrl,
      createdAt: row.createdAt
    }));
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Failed to fetch feeds:", error);
    return NextResponse.json({ error: "Failed to fetch feeds" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { url, embedCode, videoUrl } = await req.json();
    if (!url && !videoUrl) {
      return NextResponse.json({ error: "URL or video file is required" }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const finalUrl = url || videoUrl; // Ensure url is not null for DB constraint
    
    await client.execute({
      sql: `INSERT INTO InstagramPost (id, url, embedCode, videoUrl, createdAt) 
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(url) DO UPDATE SET 
              embedCode=excluded.embedCode,
              videoUrl=excluded.videoUrl`,
      args: [id, finalUrl, embedCode || null, videoUrl || null, createdAt]
    });

    return NextResponse.json({
      id,
      url: finalUrl,
      embedCode,
      videoUrl,
      createdAt
    });
  } catch (error) {
    console.error("Failed to create feed:", error);
    return NextResponse.json({ error: "Failed to create feed" }, { status: 500 });
  }
}

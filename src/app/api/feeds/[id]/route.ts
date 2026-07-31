import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    
    await db.execute({
      sql: "DELETE FROM InstagramPost WHERE id = ?",
      args: [id]
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete feed:", error);
    return NextResponse.json({ error: "Failed to delete feed" }, { status: 500 });
  }
}

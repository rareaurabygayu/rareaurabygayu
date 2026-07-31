import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { phone } = await req.json();

    if (!phone) {
      return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
    }

    const checkResult = await db.execute({
      sql: "SELECT id, name, phone FROM Customer WHERE phone = ?",
      args: [phone]
    });

    if (checkResult.rows.length > 0) {
      const customer = checkResult.rows[0];
      return NextResponse.json({ 
        exists: true, 
        customer: { id: customer.id, name: customer.name, phone: customer.phone } 
      });
    }

    return NextResponse.json({ exists: false });
  } catch (error) {
    console.error("Failed to verify user:", error);
    return NextResponse.json({ error: "Failed to verify user" }, { status: 500 });
  }
}

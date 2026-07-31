import { NextResponse } from "next/server";
import db from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, phone, password } = await req.json();

    if (!phone || !password) {
      return NextResponse.json({ error: "Phone and password are required" }, { status: 400 });
    }

    const checkResult = await db.execute({
      sql: "SELECT * FROM Customer WHERE phone = ?",
      args: [phone]
    });
    
    if (checkResult.rows.length > 0) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    
    // Import dynamically or normally. Since we're in Node environment, require works, but let's use import
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.execute({
      sql: "INSERT INTO Customer (id, name, phone, password, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)",
      args: [id, name || null, phone, hashedPassword, createdAt, createdAt]
    });

    return NextResponse.json({ success: true, customer: { id, name, phone } });
  } catch (error) {
    console.error("Failed to create user:", error);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}

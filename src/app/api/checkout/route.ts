import { NextResponse } from 'next/server';
import db from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, customerDetails, totalAmount, shippingCost = 0 } = body;

    if (!items || !items.length) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    if (!customerDetails || !customerDetails.name || !customerDetails.phone) {
      return NextResponse.json({ error: 'Missing customer details' }, { status: 400 });
    }

    // 1. Generate Order ID
    const orderId = crypto.randomUUID();
    const now = new Date().toISOString();
    const statements = [];

    // 2. Insert Order Statement
    statements.push({
      sql: `INSERT INTO "Order" (id, customerName, customerPhone, shippingAddress, customerPincode, customerCity, customerState, shippingCost, totalAmount, status, createdAt, updatedAt) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?, ?)`,
      args: [
        orderId,
        customerDetails.name,
        customerDetails.phone,
        customerDetails.address || null,
        customerDetails.pincode || null,
        customerDetails.city || null,
        customerDetails.state || null,
        shippingCost,
        totalAmount,
        now,
        now
      ]
    });

    // 3. Insert Order Items Statements
    for (const item of items) {
      const orderItemId = crypto.randomUUID();
      statements.push({
        sql: `INSERT INTO "OrderItem" (id, orderId, productId, quantity, priceAtTime) 
              VALUES (?, ?, ?, ?, ?)`,
        args: [
          orderItemId,
          orderId,
          item.id,
          item.quantity,
          item.price
        ]
      });
    }

    await db.batch(statements, 'write');

    return NextResponse.json({ success: true, orderId });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Failed to process checkout', details: error.message }, { status: 500 });
  }
}

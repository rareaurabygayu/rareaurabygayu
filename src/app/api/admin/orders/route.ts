import { NextResponse } from 'next/server';
import db from '@/lib/prisma';

export async function GET() {
  try {
    // 1. Fetch all orders
    const ordersResult = await db.execute(`
      SELECT * FROM "Order" 
      ORDER BY createdAt DESC
    `);
    
    // 2. Fetch all order items with product details
    const itemsResult = await db.execute(`
      SELECT oi.*, p.name as productName, p.category as productCategory, p.imageUrl as productImageUrl
      FROM "OrderItem" oi
      JOIN "Product" p ON oi.productId = p.id
    `);
    
    const orders = ordersResult.rows;
    const items = itemsResult.rows;

    // 3. Assemble the nested structure
    const formattedOrders = orders.map((o: any) => {
      return {
        ...o,
        items: items.filter((i: any) => i.orderId === o.id).map((i: any) => ({
          ...i,
          product: {
            name: i.productName,
            category: i.productCategory,
            imageUrl: i.productImageUrl,
          }
        }))
      };
    });

    return NextResponse.json({ 
      orders: formattedOrders,
      shiprocketConfigured: !!process.env.SHIPROCKET_EMAIL && !!process.env.SHIPROCKET_PASSWORD
    });
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

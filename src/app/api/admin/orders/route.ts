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
      SELECT oi.*, p.name as productName, p.category as productCategory, p.imageUrl as productImageUrl, p.images as productImages
      FROM "OrderItem" oi
      JOIN "Product" p ON oi.productId = p.id
    `);
    
    const orders = ordersResult.rows;
    const items = itemsResult.rows;

    // 3. Assemble the nested structure
    const formattedOrders = orders.map((o: any) => {
      return {
        ...o,
        items: items.filter((i: any) => i.orderId === o.id).map((i: any) => {
          // Resolve best image: imageUrl → first image from images JSON → null
          let resolvedImage = i.productImageUrl || null;
          if (!resolvedImage && i.productImages) {
            try {
              const imgs = JSON.parse(i.productImages);
              if (Array.isArray(imgs) && imgs.length > 0) resolvedImage = imgs[0];
            } catch {}
          }
          return {
            ...i,
            product: {
              name: i.productName,
              category: i.productCategory,
              imageUrl: resolvedImage,
            }
          };
        })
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

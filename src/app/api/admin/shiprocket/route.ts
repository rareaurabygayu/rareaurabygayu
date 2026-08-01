import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { createShiprocketOrder } from '@/lib/shiprocket';

export async function POST(request: Request) {
  try {
    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
    }

    const orderRes = await db.execute({
      sql: 'SELECT * FROM "Order" WHERE id = ?',
      args: [orderId]
    });
    const order: any = orderRes.rows[0];

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    if (order.shiprocketOrderId) {
      return NextResponse.json({ error: 'Order is already synced with Shiprocket' }, { status: 400 });
    }

    const itemsRes = await db.execute({
      sql: `
        SELECT oi.*, p.name as productName 
        FROM "OrderItem" oi
        JOIN "Product" p ON p.id = oi.productId
        WHERE oi.orderId = ?
      `,
      args: [orderId]
    });

    // Prepare payload
    // A robust integration would have actual customer addresses, but we'll use placeholder details if missing
    const [firstName, ...lastNameParts] = (order.customerName as string || '').split(' ');
    const lastName = lastNameParts.join(' ') || 'Customer';

    const orderDate = new Date(order.createdAt).toISOString().split('T')[0];

    let city = order.customerCity;
    let state = order.customerState;

    if (!city || !state || city === 'Unknown' || state === 'Unknown') {
      try {
        const pinRes = await fetch(`https://api.postalpincode.in/pincode/${order.customerPincode}`);
        const pinData = await pinRes.json();
        if (pinData && pinData[0]?.Status === 'Success') {
          city = pinData[0].PostOffice[0].District || pinData[0].PostOffice[0].Region;
          state = pinData[0].PostOffice[0].State;
        }
      } catch (e) {
        console.error('Failed to fetch pincode details', e);
      }
    }

    const orderPayload = {
      order_id: order.id,
      order_date: orderDate,
      pickup_location: 'burhanagar near new water tank', // Exact pickup location name from Shiprocket account
      billing_customer_name: firstName || 'Guest',
      billing_last_name: lastName || 'Customer',
      billing_address: order.shippingAddress || 'Not Provided',
      billing_city: city || 'New Delhi', 
      billing_pincode: order.customerPincode || '110001', 
      billing_state: state || 'Delhi',
      billing_country: 'India',
      billing_email: 'customer@example.com', // Placeholder - real app should capture email
      billing_phone: order.customerPhone,
      shipping_is_billing: true,
      order_items: itemsRes.rows.map((item: any) => ({
        name: item.productName,
        sku: item.productId,
        units: item.quantity,
        selling_price: item.priceAtTime?.toString() || '0',
      })),
      payment_method: 'Prepaid' as const, // For now, assume Prepaid
      shipping_charges: order.shippingCost || 0,
      giftwrap_charges: 0,
      transaction_charges: 0,
      total_discount: 0,
      sub_total: order.totalAmount,
      length: 10,
      breadth: 10,
      height: 10,
      weight: 0.5,
    };

    const shiprocketResponse = await createShiprocketOrder(orderPayload);
    
    // The Shiprocket API usually returns `order_id` and `shipment_id`
    const shiprocketOrderId = shiprocketResponse.order_id?.toString();
    const shiprocketShipmentId = shiprocketResponse.shipment_id?.toString();

    // Update DB
    await db.execute({
      sql: 'UPDATE "Order" SET shiprocketOrderId = ?, shiprocketShipmentId = ? WHERE id = ?',
      args: [shiprocketOrderId || null, shiprocketShipmentId || null, orderId]
    });

    return NextResponse.json({ success: true, shiprocketOrderId, shiprocketShipmentId });
  } catch (error: any) {
    console.error('Shiprocket Sync Error:', error);
    return NextResponse.json({ error: 'Failed to sync with Shiprocket', details: error.message }, { status: 500 });
  }
}

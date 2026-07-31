import { NextResponse } from 'next/server';
import db from '@/lib/prisma';
import { createShiprocketOrder } from '@/lib/shiprocket';

export async function POST(request: Request) {
  try {
    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
    }

    const order = await db.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: {
            product: true,
          }
        }
      }
    });

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    if (order.shiprocketOrderId) {
      return NextResponse.json({ error: 'Order is already synced with Shiprocket' }, { status: 400 });
    }

    // Prepare payload
    // A robust integration would have actual customer addresses, but we'll use placeholder details if missing
    const [firstName, ...lastNameParts] = order.customerName.split(' ');
    const lastName = lastNameParts.join(' ') || 'Customer';

    const orderPayload = {
      order_id: order.id,
      order_date: order.createdAt.toISOString().split('T')[0],
      pickup_location: 'Primary', // Replace with actual pickup location name configured in Shiprocket
      billing_customer_name: firstName || 'Guest',
      billing_last_name: lastName || 'Customer',
      billing_address: order.shippingAddress || 'Not Provided',
      billing_city: order.customerCity || 'Unknown', 
      billing_pincode: order.customerPincode || '000000', 
      billing_state: order.customerState || 'Unknown',
      billing_country: 'India',
      billing_email: 'customer@example.com', // Placeholder - real app should capture email
      billing_phone: order.customerPhone,
      shipping_is_billing: true,
      order_items: order.items.map(item => ({
        name: item.product.name,
        sku: item.productId,
        units: item.quantity,
        selling_price: item.priceAtTime.toString(),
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
    await db.order.update({
      where: { id: orderId },
      data: {
        shiprocketOrderId,
        shiprocketShipmentId,
      }
    });

    return NextResponse.json({ success: true, shiprocketOrderId, shiprocketShipmentId });
  } catch (error: any) {
    console.error('Shiprocket Sync Error:', error);
    return NextResponse.json({ error: 'Failed to sync with Shiprocket', details: error.message }, { status: 500 });
  }
}

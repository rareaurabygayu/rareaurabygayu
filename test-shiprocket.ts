import { config } from 'dotenv';
config({ path: '.env.local' });
import { createShiprocketOrder } from './src/lib/shiprocket';
import db from './src/lib/db';

async function main() {
  console.log('Fetching order...');
  const orderRes = await db.execute('SELECT * FROM "Order" ORDER BY createdAt DESC LIMIT 1');
  const order: any = orderRes.rows[0];

  if (!order) {
    console.log('No order found');
    return;
  }

  console.log('Fetching items for order', order.id);
  const itemsRes = await db.execute({
    sql: `
      SELECT oi.*, p.name as productName 
      FROM "OrderItem" oi
      JOIN "Product" p ON p.id = oi.productId
      WHERE oi.orderId = ?
    `,
    args: [order.id]
  });

  const [firstName, ...lastNameParts] = (order.customerName as string || '').split(' ');
  const lastName = lastNameParts.join(' ') || 'Customer';
  const orderDate = new Date(order.createdAt).toISOString().split('T')[0];

  const orderPayload = {
    order_id: order.id,
    order_date: orderDate,
    pickup_location: 'Primary', 
    billing_customer_name: firstName || 'Guest',
    billing_last_name: lastName || 'Customer',
    billing_address: order.shippingAddress || 'Not Provided',
    billing_city: order.customerCity || 'Unknown', 
    billing_pincode: order.customerPincode || '000000', 
    billing_state: order.customerState || 'Unknown',
    billing_country: 'India',
    billing_email: 'customer@example.com', 
    billing_phone: order.customerPhone,
    shipping_is_billing: true,
    order_items: itemsRes.rows.map((item: any) => ({
      name: item.productName,
      sku: item.productId,
      units: item.quantity,
      selling_price: item.priceAtTime?.toString() || '0',
    })),
    payment_method: 'Prepaid' as const, 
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

  console.log('Sending payload:', JSON.stringify(orderPayload, null, 2));
  try {
    const res = await createShiprocketOrder(orderPayload);
    console.log('Success!', res);
  } catch (error) {
    console.error('Failed!', error);
  }
}

main();

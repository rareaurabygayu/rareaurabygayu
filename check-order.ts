import { config } from 'dotenv';
config({ path: '.env.local' });
import db from './src/lib/db';

async function main() {
  const res = await db.execute('SELECT * FROM "Order" WHERE shiprocketOrderId IS NOT NULL');
  console.log('Synced orders:', res.rows.length);
  if (res.rows.length > 0) {
    console.log(res.rows[0]);
  }
}
main();

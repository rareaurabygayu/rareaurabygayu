import { createClient } from '@libsql/client';
import path from 'path';

const absoluteUrl = `file:${path.join(process.cwd(), "dev.db")}`;
const db = createClient({ url: absoluteUrl });

const products = [
  { name: "Classic Pearl Necklace", price: 2499, imageUrl: "/pearl-necklace.png", category: "Necklaces", stock: 10 },
  { name: "Elegant Drop Earrings", price: 1299, imageUrl: "/drop-earrings.png", category: "Earrings", stock: 10 },
  { name: "Vintage Pearl Bracelet", price: 1899, imageUrl: "/pearl-bracelet.png", category: "Bracelets", stock: 10 },
  { name: "Royal Kundan Set", price: 4999, imageUrl: "/kundan-set.png", category: "Value Sets", stock: 10 },
  { name: "Dainty 18K Beaded Necklace", price: 799, imageUrl: "/pearl-necklace.png", category: "Necklaces", stock: 10 },
  { name: "Classic Gold Chain", price: 899, imageUrl: "/pearl-bracelet.png", category: "Necklaces", stock: 10 },
  { name: "Adjustable Golden Heart Ring", price: 799, imageUrl: "/drop-earrings.png", category: "Rings", stock: 10 },
  { name: "Ocean Pearl Drop Earrings", price: 1499, imageUrl: "/drop-earrings.png", category: "Earrings", stock: 10 },
];

async function main() {
  const result = await db.execute("SELECT count(*) as count FROM Product");
  const count = Number(result.rows[0].count);
  
  if (count > 0) {
    console.log("Database already seeded with products.");
    return;
  }
  
  const now = new Date().toISOString();
  
  for (const p of products) {
    const id = crypto.randomUUID();
    await db.execute({
      sql: "INSERT INTO Product (id, name, category, price, stock, imageUrl, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      args: [id, p.name, p.category, p.price, p.stock, p.imageUrl, now, now]
    });
  }
  console.log("Seeded", products.length, "products.");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  });

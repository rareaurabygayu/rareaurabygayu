const { createClient } = require('@libsql/client');
const path = require('path');

async function main() {
  const dbPath = path.join(process.cwd(), 'dev.db');
  const url = `file:${dbPath}`;
  console.log("Connecting to:", url);
  const client = createClient({ url });

  const embedCode = '<iframe src="https://www.instagram.com/p/DbDNC8GNUrB/embed" width="100%" height="480" frameborder="0" scrolling="no" allowtransparency="true"></iframe>';
  
  const id = require('crypto').randomUUID();
  
  try {
    await client.execute({
      sql: 'INSERT INTO InstagramPost (id, url, embedCode, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)',
      args: [id, 'https://www.instagram.com/p/DbDNC8GNUrB/', embedCode, new Date().toISOString(), new Date().toISOString()]
    });
    console.log("Inserted!");
  } catch (e) {
    console.error("Error inserting:", e);
    // Let's try without updatedAt
    try {
        await client.execute({
            sql: 'INSERT INTO InstagramPost (id, url, embedCode, createdAt) VALUES (?, ?, ?, ?)',
            args: [id, 'https://www.instagram.com/p/DbDNC8GNUrB/', embedCode, new Date().toISOString()]
          });
          console.log("Inserted without updatedAt!");
    } catch (err) {
        console.log("Second error", err);
    }
  }
}
main();

import { createClient } from "@libsql/client";
import Database from "better-sqlite3";

const localDb = new Database("./dev.db");
const remoteDb = createClient({
  url: "libsql://anav-rareaurabygayu.aws-ap-south-1.turso.io",
  authToken: "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3ODU1NDA1NzgsImlkIjoiMDE5ZmJhODAtZWQwMS03YTM1LWI0MTgtNDNmMTUxNWQyZmJhIiwia2lkIjoiU0ZrMVFNZ2V5TU95NEFSUkVuakV5c2FBMzdrcFVtaTExX3V1UnU2WnZKayIsInJpZCI6ImNkMGM5OTI3LWQ5MjQtNDAyNC1iY2RiLWFjZjFjNmUyNjlkOCJ9.KjkwkZKm1NGFd1OykMUpNz8CQh_4XelXCq6zF6Fw7_1-sgiZCFwjQnyeg82m5O7xWMtst6KLjPzqaQhkqR1jCQ"
});

async function migrate() {
  console.log("Starting migration...");
  
  // 1. Get all tables and their creation SQL
  const tables = localDb.prepare("SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all() as any[];
  
  // Create all tables first to avoid foreign key issues
  for (const table of tables) {
    if (table.name === '_prisma_migrations') continue;
    try {
      console.log(`Creating table: ${table.name}`);
      await remoteDb.execute(table.sql);
    } catch (e: any) {
      console.log(`Table ${table.name} might already exist or error:`, e.message);
    }
  }

  const tableOrder = [
    'Customer',
    'InstagramPost',
    'Product',
    'SiteSession',
    'SiteEvent',
    'SiteImage',
    'Order',
    'OrderItem'
  ];

  // Insert data
  for (const tableName of tableOrder) {
    // 2. Fetch all data for this table
    const rows = localDb.prepare(`SELECT * FROM "${tableName}"`).all() as any[];
    console.log(`Found ${rows.length} rows in ${tableName}.`);
    
    // 3. Insert into remote
    if (rows.length > 0) {
      const keys = Object.keys(rows[0]);
      const placeholders = keys.map(() => "?").join(", ");
      const insertSql = `INSERT OR IGNORE INTO "${tableName}" (${keys.join(", ")}) VALUES (${placeholders})`;
      
      const statements = rows.map(row => {
        return {
          sql: insertSql,
          args: keys.map(k => row[k] === null ? null : row[k])
        };
      });
      
      // Batch insert
      await remoteDb.batch(statements, "write");
      console.log(`Inserted ${rows.length} rows into ${tableName}.`);
    }
  }
  
  console.log("Migration complete!");
}

migrate().catch(console.error);

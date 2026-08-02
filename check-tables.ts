import { createClient } from "@libsql/client";

const db = createClient({
  url: "file:./dev.db"
});

async function check() {
  try {
    const result = await db.execute("SELECT name FROM sqlite_master WHERE type='table'");
    console.log("Tables:", result.rows.map(r => r.name));
  } catch (error) {
    console.error("Error querying DB:", error);
  }
}

check();

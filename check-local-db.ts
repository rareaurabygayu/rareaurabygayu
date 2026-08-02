import { createClient } from "@libsql/client";

const db = createClient({
  url: "file:./dev.db"
});

async function check() {
  try {
    const result = await db.execute("SELECT * FROM Product");
    console.log("Total Products in local db:", result.rows.length);
  } catch (error) {
    console.error("Error querying DB:", error);
  }
}

check();

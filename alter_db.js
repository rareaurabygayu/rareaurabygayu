const { createClient } = require("@libsql/client");
const path = require("path");

const db = createClient({
  url: "file:" + path.join(__dirname, "dev.db"),
});

async function main() {
  try {
    await db.execute("ALTER TABLE Product ADD COLUMN images TEXT;");
    console.log("Successfully added 'images' column to Product table.");
  } catch (error) {
    console.error("Error altering table:", error.message);
  }
}

main();

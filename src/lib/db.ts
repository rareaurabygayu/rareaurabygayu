import { createClient } from "@libsql/client";
import path from "path";

const dbUrl =
  process.env.TURSO_DATABASE_URL ||
  process.env.DATABASE_URL ||
  "file:./dev.db";

let absoluteUrl = dbUrl;
if (absoluteUrl.startsWith("file:./")) {
  absoluteUrl = `file:${path.join(process.cwd(), absoluteUrl.replace("file:./", ""))}`;
} else if (absoluteUrl.startsWith("file:") && !absoluteUrl.startsWith("file:/")) {
  absoluteUrl = `file:${path.join(process.cwd(), absoluteUrl.replace("file:", ""))}`;
}

const db = createClient({
  url: absoluteUrl,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export default db;

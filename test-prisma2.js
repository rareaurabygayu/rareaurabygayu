const { PrismaClient } = require('@prisma/client');

async function main() {
  process.env.DATABASE_URL = "file:./dev.db";
  const prisma = new PrismaClient();

  console.log("Querying...");
  try {
    const posts = await prisma.instagramPost.findMany();
    console.log(posts);
  } catch (e) {
    console.error("Error:", e);
  }
}
main();

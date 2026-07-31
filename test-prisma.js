const prismaClientSingleton = require('./src/lib/prisma').default;
const prisma = require('./src/lib/prisma').default;

async function main() {
  console.log("Querying...");
  try {
    const posts = await prisma.instagramPost.findMany();
    console.log(posts);
  } catch (e) {
    console.error("Error:", e);
  }
}
main();

const { PrismaClient } = require('@prisma/client');
const { createClient } = require('@libsql/client');
const { PrismaLibSQL } = require('@prisma/adapter-libsql');

const libsql = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:./prisma/dev.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});
// @ts-ignore
const adapter = new PrismaLibSQL(libsql);
const prisma = new PrismaClient({ adapter });

async function main() {
  const url = "https://www.instagram.com/p/DbDNC8GNUrB/";
  const embedCode = `<iframe src="${url}embed" width="100%" height="480" frameborder="0" scrolling="no" allowtransparency="true"></iframe>`;
  
  const post = await prisma.instagramPost.create({
    data: { url, embedCode }
  });
  console.log("Added post:", post);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

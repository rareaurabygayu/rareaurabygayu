import db from './src/lib/prisma';

async function run() {
  try {
    await db.execute('ALTER TABLE InstagramPost ADD COLUMN videoUrl TEXT;');
    console.log('Successfully added videoUrl');
  } catch (e) {
    console.log('Error or already exists:', e);
  }
}

run();

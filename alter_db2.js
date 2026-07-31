import Database from 'better-sqlite3';

const db = new Database('dev.db');

try {
  db.exec(`ALTER TABLE InstagramPost ADD COLUMN videoUrl TEXT;`);
  console.log('Successfully added videoUrl to InstagramPost');
} catch (e) {
  console.log('Column might already exist:', e.message);
}

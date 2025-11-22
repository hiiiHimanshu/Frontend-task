/* Simple migration runner executing SQL files in db/migrations */
const fs = require('fs');
const path = require('path');
const pool = require('../src/db');

async function run() {
  const migrationsDir = path.join(__dirname, '..', 'db', 'migrations');
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  for (const file of files) {
    const fullPath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(fullPath, 'utf8');
    console.log(`Running migration ${file}`);
    await pool.query(sql);
  }
  await pool.end();
  console.log('Migrations complete');
}

run().catch((err) => {
  console.error('Migration failed', err);
  process.exit(1);
});

/**
 * Simple migration runner that executes all .sql files in migrations/ in lexical order
 * Usage: NODE_ENV=production DATABASE_URL=... node ./scripts/run-migrations.js
 */
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function main() {
  const DATABASE_URL = process.env.DATABASE_URL;
  if (!DATABASE_URL) {
    console.error('DATABASE_URL is required');
    process.exit(1);
  }
  const client = new Client({ connectionString: DATABASE_URL });
  await client.connect();
  const migrationsDir = path.join(__dirname, '..', 'migrations');
  const files = fs.readdirSync(migrationsDir).filter(f=>f.endsWith('.sql')).sort();
  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    console.log('Running', file);
    try {
      await client.query(sql);
      console.log('OK', file);
    } catch (err) {
      console.error('Failed', file, err);
      await client.end();
      process.exit(2);
    }
  }
  await client.end();
  console.log('Migrations complete');
}
main().catch(err=>{ console.error(err); process.exit(1); });

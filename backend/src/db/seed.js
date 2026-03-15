const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '..', '.env') });
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function seed() {
  const client = await pool.connect();
  try {
    console.log('🌱 Seeding database...');

    // ---- Admin User ----
    const passwordHash = await bcrypt.hash('N.cFHx9A!NmWMu7', 10);
    await client.query(`
      INSERT INTO users (username, email, password_hash, role)
      VALUES ('admin', 'admin@z-nigde.agorasylwia.com', $1, 'admin')
      ON CONFLICT (username) DO NOTHING
    `, [passwordHash]);

    // Removed Site Settings and Default Pages queries
    console.log('✅ Seed completed successfully!');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch(() => process.exit(1));

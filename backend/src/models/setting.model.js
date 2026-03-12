const pool = require('../config/db');

const SettingModel = {
  async findAll() {
    const { rows } = await pool.query(
      'SELECT * FROM site_settings ORDER BY group_name, key'
    );
    return rows;
  },

  async findByGroup(group_name) {
    const { rows } = await pool.query(
      'SELECT * FROM site_settings WHERE group_name = $1 ORDER BY key',
      [group_name]
    );
    return rows;
  },

  async findByKey(key) {
    const { rows } = await pool.query(
      'SELECT * FROM site_settings WHERE key = $1',
      [key]
    );
    return rows[0];
  },

  async upsert({ key, value, type, group_name, description }) {
    const { rows } = await pool.query(
      `INSERT INTO site_settings (key, value, type, group_name, description, updated_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       ON CONFLICT (key) DO UPDATE SET
         value = EXCLUDED.value,
         type = COALESCE(EXCLUDED.type, site_settings.type),
         group_name = COALESCE(EXCLUDED.group_name, site_settings.group_name),
         description = COALESCE(EXCLUDED.description, site_settings.description),
         updated_at = NOW()
       RETURNING *`,
      [key, value, type, group_name, description]
    );
    return rows[0];
  },

  async bulkUpdate(settings) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const results = [];
      for (const s of settings) {
        const { rows } = await client.query(
          `UPDATE site_settings SET value = $1, updated_at = NOW()
           WHERE key = $2 RETURNING *`,
          [s.value, s.key]
        );
        if (rows[0]) results.push(rows[0]);
      }
      await client.query('COMMIT');
      return results;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async getPublicSettings() {
    const { rows } = await pool.query(
      'SELECT key, value, type, group_name FROM site_settings ORDER BY group_name, key'
    );
    // Convert to grouped object
    const grouped = {};
    for (const row of rows) {
      if (!grouped[row.group_name]) grouped[row.group_name] = {};
      grouped[row.group_name][row.key] = row.value;
    }
    return grouped;
  },
};

module.exports = SettingModel;

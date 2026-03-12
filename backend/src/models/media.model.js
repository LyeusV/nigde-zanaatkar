const pool = require('../config/db');

const MediaModel = {
  async findAll({ craftsmanId = null } = {}) {
    let query = 'SELECT * FROM media';
    const params = [];
    if (craftsmanId) {
      params.push(craftsmanId);
      query += ` WHERE craftsman_id = $${params.length}`;
    }
    query += ' ORDER BY created_at DESC';
    const { rows } = await pool.query(query, params);
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query('SELECT * FROM media WHERE id = $1', [id]);
    return rows[0];
  },

  async create({ filename, original_name, mime_type, size, url, craftsman_id, uploaded_by }) {
    const { rows } = await pool.query(
      `INSERT INTO media (filename, original_name, mime_type, size, url, craftsman_id, uploaded_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [filename, original_name, mime_type, size, url, craftsman_id, uploaded_by]
    );
    return rows[0];
  },

  async delete(id) {
    const { rows } = await pool.query('DELETE FROM media WHERE id = $1 RETURNING *', [id]);
    return rows[0];
  },
};

module.exports = MediaModel;

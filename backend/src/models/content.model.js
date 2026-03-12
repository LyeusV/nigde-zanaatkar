const pool = require('../config/db');

const ContentModel = {
  async findByCraftsman(craftsmanId, { publishedOnly = false } = {}) {
    let query = `
      SELECT cc.*, u.username as author_name
      FROM craftsman_contents cc
      LEFT JOIN users u ON cc.author_id = u.id
      WHERE cc.craftsman_id = $1`;
    if (publishedOnly) query += ' AND cc.is_published = true';
    query += ' ORDER BY cc.sort_order ASC, cc.created_at DESC';

    const { rows } = await pool.query(query, [craftsmanId]);
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query(
      `SELECT cc.*, u.username as author_name
       FROM craftsman_contents cc
       LEFT JOIN users u ON cc.author_id = u.id
       WHERE cc.id = $1`,
      [id]
    );
    return rows[0];
  },

  async create({ craftsman_id, title, content, content_html, author_id, is_published = false, sort_order = 0 }) {
    const { rows } = await pool.query(
      `INSERT INTO craftsman_contents (craftsman_id, title, content, content_html, author_id, is_published, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [craftsman_id, title, JSON.stringify(content || {}), content_html || '', author_id, is_published, sort_order]
    );
    return rows[0];
  },

  async update(id, { title, content, content_html, is_published, sort_order }) {
    const { rows } = await pool.query(
      `UPDATE craftsman_contents SET
         title = COALESCE($1, title),
         content = COALESCE($2, content),
         content_html = COALESCE($3, content_html),
         is_published = COALESCE($4, is_published),
         sort_order = COALESCE($5, sort_order),
         updated_at = NOW()
       WHERE id = $6 RETURNING *`,
      [title, content ? JSON.stringify(content) : null, content_html, is_published, sort_order, id]
    );
    return rows[0];
  },

  async delete(id) {
    const { rows } = await pool.query('DELETE FROM craftsman_contents WHERE id = $1 RETURNING id', [id]);
    return rows[0];
  },
};

module.exports = ContentModel;

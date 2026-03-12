const pool = require('../config/db');

const ContentModel = {
  async findByCraftsman(craftsmanId, { publishedOnly = false } = {}) {
    let query = `
      SELECT cc.*, u.username as author_name
      FROM craftsman_contents cc
      LEFT JOIN users u ON cc.author_id = u.id
      WHERE cc.craftsman_id = $1`;
    if (publishedOnly) query += ' AND cc.is_published = true';

    const { rows } = await pool.query(query, [craftsmanId]);
    return rows[0] || null;
  },

  async upsert({ craftsman_id, title, content, content_html, author_id, is_published = false }) {
    // ON CONFLICT DO UPDATE ile 1:1 ilişkiyi garanti ediyoruz
    const { rows } = await pool.query(
      `INSERT INTO craftsman_contents (craftsman_id, title, content, content_html, author_id, is_published, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, 0)
       ON CONFLICT (craftsman_id)
       DO UPDATE SET
         title = EXCLUDED.title,
         content = EXCLUDED.content,
         content_html = EXCLUDED.content_html,
         author_id = EXCLUDED.author_id,
         is_published = EXCLUDED.is_published,
         updated_at = NOW()
       RETURNING *`,
      [
        craftsman_id, 
        title || '', 
        content ? JSON.stringify(content) : '{}', 
        content_html || '', 
        author_id, 
        is_published === true || is_published === 'true'
      ]
    );
    return rows[0];
  },

  async delete(id) {
    const { rows } = await pool.query('DELETE FROM craftsman_contents WHERE id = $1 RETURNING id', [id]);
    return rows[0];
  },
};

module.exports = ContentModel;

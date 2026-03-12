const pool = require('../config/db');

const PageModel = {
  async findAll() {
    const { rows } = await pool.query('SELECT * FROM pages ORDER BY slug ASC');
    return rows;
  },

  async findBySlug(slug) {
    const { rows } = await pool.query('SELECT * FROM pages WHERE slug = $1', [slug]);
    return rows[0];
  },

  async findById(id) {
    const { rows } = await pool.query('SELECT * FROM pages WHERE id = $1', [id]);
    return rows[0];
  },

  async update(id, { title, content, content_html, meta_description, is_active }) {
    const { rows } = await pool.query(
      `UPDATE pages SET
         title = COALESCE($1, title),
         content = COALESCE($2, content),
         content_html = COALESCE($3, content_html),
         meta_description = COALESCE($4, meta_description),
         is_active = COALESCE($5, is_active),
         updated_at = NOW()
       WHERE id = $6 RETURNING *`,
      [title, content ? JSON.stringify(content) : null, content_html, meta_description, is_active, id]
    );
    return rows[0];
  },

  async create({ slug, title, content, content_html, meta_description }) {
    const { rows } = await pool.query(
      `INSERT INTO pages (slug, title, content, content_html, meta_description)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [slug, title, JSON.stringify(content || {}), content_html || '', meta_description]
    );
    return rows[0];
  },
};

module.exports = PageModel;

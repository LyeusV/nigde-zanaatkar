const pool = require('../config/db');

const CategoryModel = {
  async findAll({ activeOnly = false } = {}) {
    let query = 'SELECT * FROM categories';
    if (activeOnly) query += ' WHERE is_active = true';
    query += ' ORDER BY sort_order ASC, name ASC';
    const { rows } = await pool.query(query);
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    return rows[0];
  },

  async findBySlug(slug) {
    const { rows } = await pool.query('SELECT * FROM categories WHERE slug = $1', [slug]);
    return rows[0];
  },

  async create({ name, slug, description, icon, image_url, is_active = true, sort_order = 0 }) {
    const { rows } = await pool.query(
      `INSERT INTO categories (name, slug, description, icon, image_url, is_active, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [name, slug, description, icon, image_url, is_active, sort_order]
    );
    return rows[0];
  },

  async update(id, { name, slug, description, icon, image_url, sort_order, is_active }) {
    const { rows } = await pool.query(
      `UPDATE categories SET
         name = COALESCE($1, name),
         slug = COALESCE($2, slug),
         description = COALESCE($3, description),
         icon = COALESCE($4, icon),
         image_url = COALESCE($5, image_url),
         sort_order = COALESCE($6, sort_order),
         is_active = COALESCE($7, is_active),
         updated_at = NOW()
       WHERE id = $8 RETURNING *`,
      [name, slug, description, icon, image_url, sort_order, is_active, id]
    );
    return rows[0];
  },

  async delete(id) {
    const { rows } = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
    return rows[0];
  },

  async getCraftsmenCount(categoryId) {
    const { rows } = await pool.query(
      'SELECT COUNT(*) as count FROM craftsmen WHERE category_id = $1 AND is_active = true',
      [categoryId]
    );
    return parseInt(rows[0].count);
  },
};

module.exports = CategoryModel;

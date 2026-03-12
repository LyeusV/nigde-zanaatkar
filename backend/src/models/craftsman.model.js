const pool = require('../config/db');

const CraftsmanModel = {
  async findAll({ activeOnly = false, categoryId = null } = {}) {
    let query = 'SELECT c.*, cat.name as category_name, cat.slug as category_slug FROM craftsmen c LEFT JOIN categories cat ON c.category_id = cat.id';
    const params = [];
    const conditions = [];

    if (activeOnly) conditions.push('c.is_active = true');
    if (categoryId) {
      params.push(categoryId);
      conditions.push(`c.category_id = $${params.length}`);
    }

    if (conditions.length > 0) query += ' WHERE ' + conditions.join(' AND ');
    query += ' ORDER BY c.sort_order ASC, c.name ASC';

    const { rows } = await pool.query(query, params);
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query(
      `SELECT c.*, cat.name as category_name, cat.slug as category_slug
       FROM craftsmen c
       LEFT JOIN categories cat ON c.category_id = cat.id
       WHERE c.id = $1`,
      [id]
    );
    return rows[0];
  },

  async findBySlug(slug) {
    const { rows } = await pool.query(
      `SELECT c.*, cat.name as category_name, cat.slug as category_slug
       FROM craftsmen c
       LEFT JOIN categories cat ON c.category_id = cat.id
       WHERE c.slug = $1`,
      [slug]
    );
    return rows[0];
  },

  async findByCategorySlug(categorySlug, { activeOnly = false } = {}) {
    let query = `
      SELECT c.*, cat.name as category_name, cat.slug as category_slug
      FROM craftsmen c
      LEFT JOIN categories cat ON c.category_id = cat.id
      WHERE cat.slug = $1`;
    if (activeOnly) query += ' AND c.is_active = true';
    query += ' ORDER BY c.sort_order ASC, c.name ASC';

    const { rows } = await pool.query(query, [categorySlug]);
    return rows;
  },

  async create(data) {
    const {
      category_id, name, slug, title, profile_image,
      phone, whatsapp, address, city, website, map_url,
      social_media, is_active = true, sort_order = 0
    } = data;

    const { rows } = await pool.query(
      `INSERT INTO craftsmen (category_id, name, slug, title, profile_image,
        phone, whatsapp, address, city, website, map_url, social_media, is_active, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [category_id, name, slug, title, profile_image,
       phone, whatsapp, address, city || 'Niğde', website, map_url,
       JSON.stringify(social_media || {}), is_active, sort_order]
    );
    return rows[0];
  },

  async update(id, data) {
    const {
      category_id, name, slug, title, profile_image,
      phone, whatsapp, address, city, website, map_url,
      social_media, is_active, sort_order
    } = data;

    const { rows } = await pool.query(
      `UPDATE craftsmen SET
         category_id = COALESCE($1, category_id),
         name = COALESCE($2, name),
         slug = COALESCE($3, slug),
         title = COALESCE($4, title),
         profile_image = COALESCE($5, profile_image),
         phone = COALESCE($6, phone),
         whatsapp = COALESCE($7, whatsapp),
         address = COALESCE($8, address),
         city = COALESCE($9, city),
         website = COALESCE($10, website),
         map_url = COALESCE($11, map_url),
         social_media = COALESCE($12, social_media),
         is_active = COALESCE($13, is_active),
         sort_order = COALESCE($14, sort_order),
         updated_at = NOW()
       WHERE id = $15 RETURNING *`,
      [category_id, name, slug, title, profile_image,
       phone, whatsapp, address, city, website, map_url,
       social_media ? JSON.stringify(social_media) : null,
       is_active, sort_order, id]
    );
    return rows[0];
  },

  async delete(id) {
    const { rows } = await pool.query('DELETE FROM craftsmen WHERE id = $1 RETURNING id', [id]);
    return rows[0];
  },

  async search(query) {
    const { rows } = await pool.query(
      `SELECT c.*, cat.name as category_name
       FROM craftsmen c
       LEFT JOIN categories cat ON c.category_id = cat.id
       WHERE c.is_active = true
         AND (c.name ILIKE $1 OR c.title ILIKE $1 OR cat.name ILIKE $1)
       ORDER BY c.name ASC`,
      [`%${query}%`]
    );
    return rows;
  },
};

module.exports = CraftsmanModel;

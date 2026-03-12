const slugify = require('slugify');
const CategoryModel = require('../models/category.model');

const CategoriesController = {
  // GET /api/categories - Public: aktif kategorileri listele
  async getAll(req, res, next) {
    try {
      const activeOnly = !req.user; // Public = only active
      const categories = await CategoryModel.findAll({ activeOnly });
      res.json(categories);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/categories/:slug - Public: slug ile kategori
  async getBySlug(req, res, next) {
    try {
      const category = await CategoryModel.findBySlug(req.params.slug);
      if (!category) {
        return res.status(404).json({ error: 'Kategori bulunamadı' });
      }
      const craftsmenCount = await CategoryModel.getCraftsmenCount(category.id);
      res.json({ ...category, craftsmen_count: craftsmenCount });
    } catch (err) {
      next(err);
    }
  },

  // POST /api/categories - Admin: yeni kategori
  async create(req, res, next) {
    try {
      const { name, description, icon, image_url, sort_order } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Kategori adı gerekli' });
      }
      const slug = slugify(name, { lower: true, strict: true });
      const category = await CategoryModel.create({
        name, slug, description, icon, image_url, sort_order,
      });
      res.status(201).json(category);
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/categories/:id - Admin: güncelle
  async update(req, res, next) {
    try {
      const { name, description, icon, image_url, sort_order, is_active } = req.body;
      const slug = name ? slugify(name, { lower: true, strict: true }) : undefined;
      const category = await CategoryModel.update(req.params.id, {
        name, slug, description, icon, image_url, sort_order, is_active,
      });
      if (!category) {
        return res.status(404).json({ error: 'Kategori bulunamadı' });
      }
      res.json(category);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/categories/:id - Admin: sil
  async delete(req, res, next) {
    try {
      const result = await CategoryModel.delete(req.params.id);
      if (!result) {
        return res.status(404).json({ error: 'Kategori bulunamadı' });
      }
      res.json({ message: 'Kategori silindi' });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = CategoriesController;

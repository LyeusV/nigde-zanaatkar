const slugify = require('slugify');
const CraftsmanModel = require('../models/craftsman.model');

const CraftsmenController = {
  // GET /api/craftsmen - Public: zanaatkarları listele
  async getAll(req, res, next) {
    try {
      const { category_id, category_slug, search } = req.query;
      const activeOnly = !req.user;

      if (search) {
        const results = await CraftsmanModel.search(search);
        return res.json(results);
      }

      if (category_slug) {
        const results = await CraftsmanModel.findByCategorySlug(category_slug, { activeOnly });
        return res.json(results);
      }

      const craftsmen = await CraftsmanModel.findAll({
        activeOnly,
        categoryId: category_id || null,
      });
      res.json(craftsmen);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/craftsmen/:slug - Public: slug ile zanaatkar
  async getBySlug(req, res, next) {
    try {
      const craftsman = await CraftsmanModel.findBySlug(req.params.slug);
      if (!craftsman) {
        return res.status(404).json({ error: 'Zanaatkar bulunamadı' });
      }
      res.json(craftsman);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/craftsmen/id/:id - Admin: ID ile zanaatkar
  async getById(req, res, next) {
    try {
      const craftsman = await CraftsmanModel.findById(req.params.id);
      if (!craftsman) {
        return res.status(404).json({ error: 'Zanaatkar bulunamadı' });
      }
      res.json(craftsman);
    } catch (err) {
      next(err);
    }
  },

  // POST /api/craftsmen - Admin: yeni zanaatkar
  async create(req, res, next) {
    try {
      const { name, is_active, ...rest } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Zanaatkar adı gerekli' });
      }
      const slug = slugify(name, { lower: true, strict: true });
      const craftsman = await CraftsmanModel.create({ name, slug, is_active, ...rest });
      res.status(201).json(craftsman);
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/craftsmen/:id - Admin: güncelle
  async update(req, res, next) {
    try {
      const { name, is_active, ...rest } = req.body;
      const slug = name ? slugify(name, { lower: true, strict: true }) : undefined;
      const craftsman = await CraftsmanModel.update(req.params.id, { name, slug, is_active, ...rest });
      if (!craftsman) {
        return res.status(404).json({ error: 'Zanaatkar bulunamadı' });
      }
      res.json(craftsman);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/craftsmen/:id - Admin: sil
  async delete(req, res, next) {
    try {
      const result = await CraftsmanModel.delete(req.params.id);
      if (!result) {
        return res.status(404).json({ error: 'Zanaatkar bulunamadı' });
      }
      res.json({ message: 'Zanaatkar silindi' });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = CraftsmenController;

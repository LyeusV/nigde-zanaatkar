const PageModel = require('../models/page.model');

const PagesController = {
  // GET /api/pages - Public: tüm sayfaları listele
  async getAll(req, res, next) {
    try {
      const pages = await PageModel.findAll();
      res.json(pages);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/pages/:slug - Public: slug ile sayfa
  async getBySlug(req, res, next) {
    try {
      const page = await PageModel.findBySlug(req.params.slug);
      if (!page) {
        return res.status(404).json({ error: 'Sayfa bulunamadı' });
      }
      res.json(page);
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/pages/:id - Admin: sayfa güncelle
  async update(req, res, next) {
    try {
      const { title, content, content_html, meta_description, is_active } = req.body;
      const page = await PageModel.update(req.params.id, {
        title, content, content_html, meta_description, is_active,
      });
      if (!page) {
        return res.status(404).json({ error: 'Sayfa bulunamadı' });
      }
      res.json(page);
    } catch (err) {
      next(err);
    }
  },

  // POST /api/pages - Admin: yeni sayfa oluştur
  async create(req, res, next) {
    try {
      const { slug, title, content, content_html, meta_description } = req.body;
      if (!slug) {
        return res.status(400).json({ error: 'Sayfa slug gerekli' });
      }
      const page = await PageModel.create({ slug, title, content, content_html, meta_description });
      res.status(201).json(page);
    } catch (err) {
      next(err);
    }
  },
};

module.exports = PagesController;

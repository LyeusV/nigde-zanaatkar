const ContentModel = require('../models/content.model');

const ContentController = {
  // GET /api/content/craftsman/:craftsmanId - İçerikleri listele
  async getByCraftsman(req, res, next) {
    try {
      const publishedOnly = !req.user;
      const contents = await ContentModel.findByCraftsman(req.params.craftsmanId, { publishedOnly });
      res.json(contents);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/content/:id - Tekil içerik
  async getById(req, res, next) {
    try {
      const content = await ContentModel.findById(req.params.id);
      if (!content) {
        return res.status(404).json({ error: 'İçerik bulunamadı' });
      }
      res.json(content);
    } catch (err) {
      next(err);
    }
  },

  // POST /api/content - Admin: yeni içerik
  async create(req, res, next) {
    try {
      const { craftsman_id, title, content, content_html, is_published, sort_order } = req.body;
      if (!craftsman_id) {
        return res.status(400).json({ error: 'craftsman_id gerekli' });
      }
      const newContent = await ContentModel.create({
        craftsman_id,
        title,
        content,
        content_html,
        author_id: req.user.id,
        is_published,
        sort_order,
      });
      res.status(201).json(newContent);
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/content/:id - Admin: güncelle
  async update(req, res, next) {
    try {
      const { title, content, content_html, is_published, sort_order } = req.body;
      const updated = await ContentModel.update(req.params.id, {
        title, content, content_html, is_published, sort_order,
      });
      if (!updated) {
        return res.status(404).json({ error: 'İçerik bulunamadı' });
      }
      res.json(updated);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/content/:id - Admin: sil
  async delete(req, res, next) {
    try {
      const result = await ContentModel.delete(req.params.id);
      if (!result) {
        return res.status(404).json({ error: 'İçerik bulunamadı' });
      }
      res.json({ message: 'İçerik silindi' });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = ContentController;

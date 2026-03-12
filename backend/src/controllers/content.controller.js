const ContentModel = require('../models/content.model');

const ContentController = {
  // GET /api/content/craftsman/:craftsmanId - İçeriği getir (tekil)
  async getByCraftsman(req, res, next) {
    try {
      const publishedOnly = !req.user;
      const content = await ContentModel.findByCraftsman(req.params.craftsmanId, { publishedOnly });
      // Eğer içerik yoksa veya public ise ve yayınlanmamışsa 404 dönebiliriz,
      // ancak admin panelde boş gelmeli ki yeni oluşturabilsin.
      res.json(content || {});
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/content/craftsman/:craftsmanId - Admin: upsert (varsa güncelle, yoksa ekle)
  async upsert(req, res, next) {
    try {
      const { title, content, content_html, is_published } = req.body;
      const craftsman_id = req.params.craftsmanId;
      
      const newContent = await ContentModel.upsert({
        craftsman_id,
        title,
        content,
        content_html,
        author_id: req.user.id,
        is_published,
      });
      res.json(newContent);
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

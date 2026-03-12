const path = require('path');
const fs = require('fs');
const MediaModel = require('../models/media.model');

const MediaController = {
  // POST /api/media/upload - Dosya yükle
  async upload(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'Dosya seçilmedi' });
      }

      const { craftsman_id } = req.body;
      const fileUrl = `/uploads/${req.file.filename}`;

      const media = await MediaModel.create({
        filename: req.file.filename,
        original_name: req.file.originalname,
        mime_type: req.file.mimetype,
        size: req.file.size,
        url: fileUrl,
        craftsman_id: craftsman_id || null,
        uploaded_by: req.user.id,
      });

      res.status(201).json(media);
    } catch (err) {
      next(err);
    }
  },

  // POST /api/media/upload-multiple - Çoklu dosya yükle
  async uploadMultiple(req, res, next) {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ error: 'Dosya seçilmedi' });
      }

      const { craftsman_id } = req.body;
      const mediaList = [];

      for (const file of req.files) {
        const media = await MediaModel.create({
          filename: file.filename,
          original_name: file.originalname,
          mime_type: file.mimetype,
          size: file.size,
          url: `/uploads/${file.filename}`,
          craftsman_id: craftsman_id || null,
          uploaded_by: req.user.id,
        });
        mediaList.push(media);
      }

      res.status(201).json(mediaList);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/media - Medya listele
  async getAll(req, res, next) {
    try {
      const { craftsman_id } = req.query;
      const media = await MediaModel.findAll({
        craftsmanId: craftsman_id || null,
      });
      res.json(media);
    } catch (err) {
      next(err);
    }
  },

  // DELETE /api/media/:id - Medya sil (dosya + kayıt)
  async delete(req, res, next) {
    try {
      const media = await MediaModel.findById(req.params.id);
      if (!media) {
        return res.status(404).json({ error: 'Medya bulunamadı' });
      }

      // Dosyayı diskten sil
      const filePath = path.join(__dirname, '..', '..', 'uploads', media.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      await MediaModel.delete(req.params.id);
      res.json({ message: 'Medya silindi' });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = MediaController;

const SettingModel = require('../models/setting.model');

const SettingsController = {
  // GET /api/settings - Public: tüm ayarları grouped olarak getir
  async getPublic(req, res, next) {
    try {
      const settings = await SettingModel.getPublicSettings();
      res.json(settings);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/settings/all - Admin: tüm ayarları detaylı getir
  async getAll(req, res, next) {
    try {
      const settings = await SettingModel.findAll();
      res.json(settings);
    } catch (err) {
      next(err);
    }
  },

  // GET /api/settings/group/:group - Admin: grup bazlı ayarlar
  async getByGroup(req, res, next) {
    try {
      const settings = await SettingModel.findByGroup(req.params.group);
      res.json(settings);
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/settings - Admin: tekil ayar güncelle/oluştur
  async upsert(req, res, next) {
    try {
      const { key, value, type, group_name, description } = req.body;
      if (!key || value === undefined) {
        return res.status(400).json({ error: 'Key ve value gerekli' });
      }
      const setting = await SettingModel.upsert({ key, value, type, group_name, description });
      res.json(setting);
    } catch (err) {
      next(err);
    }
  },

  // PUT /api/settings/bulk - Admin: toplu ayar güncelleme
  async bulkUpdate(req, res, next) {
    try {
      const { settings } = req.body;
      if (!Array.isArray(settings) || settings.length === 0) {
        return res.status(400).json({ error: 'settings dizisi gerekli' });
      }
      const updated = await SettingModel.bulkUpdate(settings);
      res.json(updated);
    } catch (err) {
      next(err);
    }
  },
};

module.exports = SettingsController;

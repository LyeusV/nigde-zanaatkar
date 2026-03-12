import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../api/axios';
import { useTheme } from '../../context/ThemeContext';

function SettingsPage() {
  const [settings, setSettings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { refreshSettings } = useTheme();

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data } = await api.get('/settings/all');
      setSettings(data);
    } catch (err) {
      toast.error('Ayarlar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setSettings(prev => prev.map(s => s.key === key ? { ...s, value } : s));
  };

  const handleSave = async () => {
    try {
      const updates = settings.map(s => ({ key: s.key, value: s.value }));
      await api.put('/settings/bulk', { settings: updates });
      await refreshSettings();
      toast.success('Ayarlar kaydedildi!');
    } catch (err) {
      toast.error('Ayarlar kaydedilemedi');
    }
  };

  // Group settings
  const groups = {};
  settings.forEach(s => {
    if (!groups[s.group_name]) groups[s.group_name] = [];
    groups[s.group_name].push(s);
  });

  const groupLabels = {
    general: '🏠 Genel',
    theme: '🎨 Tema Renkleri',
    contact: '📞 İletişim',
    social: '🌐 Sosyal Medya',
    seo: '🔍 SEO',
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Site Ayarları</h1>
        <button className="btn btn-primary" onClick={handleSave}>💾 Kaydet</button>
      </div>

      {Object.entries(groups).map(([group, items]) => (
        <div key={group} className="card" style={{ marginBottom: '1.5rem' }}>
          <div className="card-body">
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>
              {groupLabels[group] || group}
            </h2>
            {items.map((s) => (
              <div key={s.key} className="form-group">
                <label>{s.description || s.key}</label>
                {s.type === 'color' ? (
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input
                      type="color"
                      value={s.value}
                      onChange={(e) => handleChange(s.key, e.target.value)}
                      style={{ width: '50px', height: '40px', border: 'none', cursor: 'pointer' }}
                    />
                    <input
                      type="text"
                      className="form-control"
                      value={s.value}
                      onChange={(e) => handleChange(s.key, e.target.value)}
                      style={{ maxWidth: '200px' }}
                    />
                  </div>
                ) : (
                  <input
                    type="text"
                    className="form-control"
                    value={s.value}
                    onChange={(e) => handleChange(s.key, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SettingsPage;

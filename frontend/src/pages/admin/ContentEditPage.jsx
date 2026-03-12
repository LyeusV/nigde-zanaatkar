import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import TipTapEditor from '../../components/editor/TipTapEditor';
import api from '../../api/axios';

function ContentEditPage() {
  const { craftsmanId } = useParams();
  const [craftsman, setCraftsman] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [form, setForm] = useState({ title: '', is_published: false });
  const [editorData, setEditorData] = useState({ json: {}, html: '' });

  useEffect(() => { loadData(); }, [craftsmanId]);

  const loadData = async () => {
    try {
      const [craftsmanRes, contentRes] = await Promise.all([
        api.get(`/craftsmen/${craftsmanId}`).catch(() => ({ data: null })),
        api.get(`/content/craftsman/${craftsmanId}`),
      ]);
      
      if (craftsmanRes.data) setCraftsman(craftsmanRes.data);
      
      const content = contentRes.data;
      if (content && Object.keys(content).length > 0) {
        setForm({ title: content.title || '', is_published: content.is_published || false });
        setEditorData({ json: content.content || {}, html: content.content_html || '' });
      }
    } catch (err) {
      toast.error('Veriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const payload = {
        title: form.title,
        content: editorData.json,
        content_html: editorData.html,
        is_published: form.is_published,
      };

      await api.put(`/content/craftsman/${craftsmanId}`, payload);
      toast.success('İçerik kaydedildi');
      loadData();
    } catch (err) {
      toast.error('İçerik kaydedilemedi');
    }
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <div>
      <Link to="/admin/zanaatkarlar" style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>
        ← Zanaatkarlar Listesi
      </Link>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem', marginBottom: '2rem' }}>
        {craftsman?.name || 'Zanaatkar'} - İçerik Yönetimi
      </h1>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-body">
          <div className="form-group">
            <label>Sayfa Başlığı</label>
            <input
              className="form-control"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="İçerik başlığı (opsiyonel)"
            />
          </div>
          <div className="form-group">
            <label>İçerik Detayları</label>
            <TipTapEditor
              content={editorData.html || ''}
              onUpdate={setEditorData}
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              />
              Yayınla
            </label>
            <button className="btn btn-primary" onClick={handleSave}>💾 Kaydet</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentEditPage;

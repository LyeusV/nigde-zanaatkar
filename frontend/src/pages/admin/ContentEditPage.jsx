import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import TipTapEditor from '../../components/editor/TipTapEditor';
import api from '../../api/axios';

function ContentEditPage() {
  const { craftsmanId } = useParams();
  const [craftsman, setCraftsman] = useState(null);
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingContent, setEditingContent] = useState(null);
  const [form, setForm] = useState({ title: '', is_published: false });
  const [editorData, setEditorData] = useState({ json: {}, html: '' });

  useEffect(() => { loadData(); }, [craftsmanId]);

  const loadData = async () => {
    try {
      const [craftsmanRes, contentsRes] = await Promise.all([
        api.get(`/craftsmen/${craftsmanId}`).catch(() => ({ data: null })),
        api.get(`/content/craftsman/${craftsmanId}`),
      ]);
      if (craftsmanRes.data) setCraftsman(craftsmanRes.data);
      setContents(contentsRes.data);
    } catch (err) {
      toast.error('Veriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const payload = {
        craftsman_id: parseInt(craftsmanId),
        title: form.title,
        content: editorData.json,
        content_html: editorData.html,
        is_published: form.is_published,
      };

      if (editingContent) {
        await api.put(`/content/${editingContent.id}`, payload);
        toast.success('İçerik güncellendi');
      } else {
        await api.post('/content', payload);
        toast.success('İçerik oluşturuldu');
      }
      setEditingContent(null);
      setForm({ title: '', is_published: false });
      setEditorData({ json: {}, html: '' });
      loadData();
    } catch (err) {
      toast.error('İçerik kaydedilemedi');
    }
  };

  const handleEdit = (content) => {
    setEditingContent(content);
    setForm({ title: content.title || '', is_published: content.is_published });
    setEditorData({ json: content.content, html: content.content_html });
  };

  const handleDelete = async (id) => {
    if (!confirm('Bu içeriği silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/content/${id}`);
      toast.success('İçerik silindi');
      loadData();
    } catch (err) {
      toast.error('İçerik silinemedi');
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

      {/* Editor */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-body">
          <h2 style={{ marginBottom: '1rem' }}>
            {editingContent ? 'İçerik Düzenle' : 'Yeni İçerik'}
          </h2>
          <div className="form-group">
            <label>Başlık</label>
            <input
              className="form-control"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="İçerik başlığı"
            />
          </div>
          <div className="form-group">
            <label>İçerik</label>
            <TipTapEditor
              content={editingContent?.content_html || ''}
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
            {editingContent && (
              <button className="btn btn-outline" onClick={() => {
                setEditingContent(null);
                setForm({ title: '', is_published: false });
                setEditorData({ json: {}, html: '' });
              }}>
                İptal
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content List */}
      <div className="card">
        <div className="card-body">
          <h2 style={{ marginBottom: '1rem' }}>Mevcut İçerikler</h2>
          {contents.map((c) => (
            <div key={c.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)',
            }}>
              <div>
                <span style={{ fontWeight: 600 }}>{c.title || '(Başlıksız)'}</span>
                <span style={{
                  marginLeft: '0.5rem', fontSize: '0.75rem', padding: '2px 8px',
                  borderRadius: '12px',
                  background: c.is_published ? '#dcfce7' : '#fef3c7',
                  color: c.is_published ? '#166534' : '#92400e',
                }}>
                  {c.is_published ? 'Yayında' : 'Taslak'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-sm btn-outline" onClick={() => handleEdit(c)}>Düzenle</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>Sil</button>
              </div>
            </div>
          ))}
          {contents.length === 0 && <p style={{ color: '#9ca3af' }}>Henüz içerik yok.</p>}
        </div>
      </div>
    </div>
  );
}

export default ContentEditPage;

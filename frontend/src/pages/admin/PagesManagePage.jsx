import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import TipTapEditor from '../../components/editor/TipTapEditor';
import api from '../../api/axios';

function PagesManagePage() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPage, setEditingPage] = useState(null);
  const [form, setForm] = useState({ title: '', meta_description: '' });
  const [editorData, setEditorData] = useState({ json: {}, html: '' });

  useEffect(() => { loadPages(); }, []);

  const loadPages = async () => {
    try {
      const { data } = await api.get('/pages');
      setPages(data);
    } catch (err) {
      toast.error('Sayfalar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (page) => {
    setEditingPage(page);
    setForm({ title: page.title || '', meta_description: page.meta_description || '' });
    setEditorData({ json: page.content, html: page.content_html });
  };

  const handleSave = async () => {
    try {
      await api.put(`/pages/${editingPage.id}`, {
        title: form.title,
        content: editorData.json,
        content_html: editorData.html,
        meta_description: form.meta_description,
      });
      toast.success('Sayfa güncellendi');
      setEditingPage(null);
      loadPages();
    } catch (err) {
      toast.error('Sayfa kaydedilemedi');
    }
  };

  const pageLabels = { home: 'Ana Sayfa', about: 'Hakkımızda' };

  if (loading) return <p>Yükleniyor...</p>;

  if (editingPage) {
    return (
      <div>
        <button className="btn btn-outline" onClick={() => setEditingPage(null)} style={{ marginBottom: '1rem' }}>
          ← Geri
        </button>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>
          {pageLabels[editingPage.slug] || editingPage.slug} Düzenle
        </h1>
        <div className="card">
          <div className="card-body">
            <div className="form-group">
              <label>Başlık</label>
              <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label>SEO Açıklaması</label>
              <input className="form-control" value={form.meta_description} onChange={(e) => setForm({ ...form, meta_description: e.target.value })} />
            </div>
            <div className="form-group">
              <label>İçerik</label>
              <TipTapEditor content={editingPage.content_html || ''} onUpdate={setEditorData} />
            </div>
            <button className="btn btn-primary" onClick={handleSave}>💾 Kaydet</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Sayfalar</h1>
      <div className="card">
        <div className="card-body">
          {pages.map((page) => (
            <div key={page.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)',
            }}>
              <div>
                <span style={{ fontWeight: 600 }}>{pageLabels[page.slug] || page.title}</span>
                <span style={{ fontSize: '0.85rem', color: '#6b7280', marginLeft: '0.5rem' }}>
                  /{page.slug}
                </span>
              </div>
              <button className="btn btn-sm btn-outline" onClick={() => handleEdit(page)}>
                Düzenle
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PagesManagePage;

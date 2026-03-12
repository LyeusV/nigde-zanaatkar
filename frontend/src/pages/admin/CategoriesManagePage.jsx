import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../api/axios';

function CategoriesManagePage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({ name: '', description: '', icon: '', image_url: '', is_active: true });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { loadCategories(); }, []);

  const loadCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (err) {
      toast.error('Kategoriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, form);
        toast.success('Kategori güncellendi');
      } else {
        await api.post('/categories', form);
        toast.success('Kategori oluşturuldu');
      }
      resetForm();
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Bir hata oluştu');
    }
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name, description: cat.description || '', icon: cat.icon || '', image_url: cat.image_url || '', is_active: cat.is_active !== false });
    setEditingId(cat.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Bu kategoriyi silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Kategori silindi');
      loadCategories();
    } catch (err) {
      toast.error('Kategori silinemedi');
    }
  };

  const resetForm = () => {
    setForm({ name: '', description: '', icon: '', image_url: '', is_active: true });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Kategoriler</h1>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'İptal' : '+ Yeni Zanaatkar'}
        </button>
      </div>


      {/* Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-body">
            <h2 style={{ marginBottom: '1rem' }}>{editingId ? 'Kategori Düzenle' : 'Yeni Kategori'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label>Kategori Adı *</label>
                  <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>İkon (Emoji)</label>
                  <input className="form-control" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="🔨" />
                </div>
              </div>
              <div className="form-group">
                <label>Açıklama</label>
                <textarea className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />
              </div>
              <div className="form-group">
                <label>Görsel URL</label>
                <input className="form-control" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  />
                  Kategori Aktif (Sitede Görünür)
                </label>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="submit" className="btn btn-primary">{editingId ? 'Güncelle' : 'Ekle'}</button>
                {/* {editingId && (
                  <button type="button" className="btn btn-outline" onClick={() => { setEditingId(null); setForm({ name: '', description: '', icon: '', image_url: '', is_active: true }); }}>
                    İptal
                  </button>
                )} */}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      <div className="card">
        <div className="card-body">
          {categories.map((cat) => (
            <div key={cat.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {cat.icon && <span style={{ fontSize: '1.3rem' }}>{cat.icon}</span>}
                <span style={{ fontWeight: 600 }}>{cat.name}</span>
                <span style={{
                  fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px',
                  background: cat.is_active ? '#dcfce7' : '#fee2e2',
                  color: cat.is_active ? '#166534' : '#991b1b',
                }}>
                  {cat.is_active ? 'Aktif' : 'Pasif'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-sm btn-outline" onClick={() => handleEdit(cat)}>Düzenle</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(cat.id)}>Sil</button>
              </div>
            </div>
          ))}
          {categories.length === 0 && <p style={{ color: '#9ca3af' }}>Henüz kategori yok.</p>}
        </div>
      </div>
    </div>
  );
}

export default CategoriesManagePage;

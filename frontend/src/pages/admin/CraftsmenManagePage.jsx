import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../api/axios';

function CraftsmenManagePage() {
  const [craftsmen, setCraftsmen] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '', category_id: '', title: '', phone: '', whatsapp: '',
    address: '', city: 'Niğde', website: '', profile_image: '', is_active: true
  });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [craftsmenRes, catRes] = await Promise.all([
        api.get('/craftsmen'),
        api.get('/categories'),
      ]);
      setCraftsmen(craftsmenRes.data);
      setCategories(catRes.data);
    } catch (err) {
      toast.error('Veriler yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/craftsmen/${editingId}`, form);
        toast.success('Zanaatkar güncellendi');
      } else {
        await api.post('/craftsmen', form);
        toast.success('Zanaatkar oluşturuldu');
      }
      resetForm();
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Bir hata oluştu');
    }
  };

  const handleEdit = (c) => {
    setForm({
      name: c.name, category_id: c.category_id || '', title: c.title || '',
      phone: c.phone || '', whatsapp: c.whatsapp || '', address: c.address || '',
      city: c.city || 'Niğde', website: c.website || '', profile_image: c.profile_image || '',
      is_active: c.is_active !== false
    });
    setEditingId(c.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Bu zanaatkarı silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/craftsmen/${id}`);
      toast.success('Zanaatkar silindi');
      loadData();
    } catch (err) {
      toast.error('Zanaatkar silinemedi');
    }
  };

  const resetForm = () => {
    setForm({ name: '', category_id: '', title: '', phone: '', whatsapp: '', address: '', city: 'Niğde', website: '', profile_image: '', is_active: true });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Zanaatkarlar</h1>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'İptal' : '+ Yeni Zanaatkar'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-body">
            <h2 style={{ marginBottom: '1rem' }}>{editingId ? 'Zanaatkar Düzenle' : 'Yeni Zanaatkar'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-2">
                <div className="form-group">
                  <label>İsim *</label>
                  <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Kategori</label>
                  <select className="form-control" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                    <option value="">Seçiniz</option>
                    {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Kısa Açıklama</label>
                  <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Profil Görseli URL</label>
                  <input className="form-control" value={form.profile_image} onChange={(e) => setForm({ ...form, profile_image: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Telefon</label>
                  <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>WhatsApp</label>
                  <input className="form-control" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Şehir</label>
                  <input className="form-control" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Web Sitesi</label>
                  <input className="form-control" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Adres</label>
                <textarea className="form-control" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} />
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  />
                  Zanaatkar Aktif (Sitede Görünür)
                </label>
              </div>
              <button type="submit" className="btn btn-primary">{editingId ? 'Güncelle' : 'Ekle'}</button>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      <div className="card">
        <div className="card-body">
          {craftsmen.map((c) => (
            <div key={c.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)',
            }}>
              <div>
                <span style={{ fontWeight: 600 }}>{c.name}</span>
                {c.category_name && (
                  <span style={{ fontSize: '0.85rem', color: '#6b7280', marginLeft: '0.5rem' }}>
                    ({c.category_name})
                  </span>
                )}
                <span style={{
                  marginLeft: '0.5rem', fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px',
                  background: c.is_active ? '#dcfce7' : '#fee2e2',
                  color: c.is_active ? '#166534' : '#991b1b',
                }}>
                  {c.is_active ? 'Aktif' : 'Pasif'}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to={`/admin/icerik/${c.id}`} className="btn btn-sm btn-secondary">İçerik</Link>
                <button className="btn btn-sm btn-outline" onClick={() => handleEdit(c)}>Düzenle</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>Sil</button>
              </div>
            </div>
          ))}
          {craftsmen.length === 0 && <p style={{ color: '#9ca3af' }}>Henüz zanaatkar yok.</p>}
        </div>
      </div>
    </div>
  );
}

export default CraftsmenManagePage;

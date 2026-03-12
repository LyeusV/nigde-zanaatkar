import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../api/axios';

function MediaManagePage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { loadMedia(); }, []);

  const loadMedia = async () => {
    try {
      const { data } = await api.get('/media');
      setMedia(data);
    } catch (err) {
      toast.error('Medya yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files.length) return;

    setUploading(true);
    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file);
    }

    try {
      await api.post('/media/upload-multiple', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Dosyalar yüklendi');
      loadMedia();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Yükleme başarısız');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Bu medyayı silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/media/${id}`);
      toast.success('Medya silindi');
      loadMedia();
    } catch (err) {
      toast.error('Medya silinemedi');
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    toast.info('URL kopyalandı');
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  return (
    <div>
      <div className="admin-header">
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Medya Yönetimi</h1>
        <label className="btn btn-primary" style={{ cursor: 'pointer' }}>
          {uploading ? 'Yükleniyor...' : '📤 Dosya Yükle'}
          <input type="file" multiple hidden onChange={handleUpload} accept="image/*,video/*,.pdf" />
        </label>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '1rem',
      }}>
        {media.map((m) => (
          <div key={m.id} className="card">
            {m.mime_type?.startsWith('image/') ? (
              <img src={m.url} alt={m.original_name} className="card-image" />
            ) : (
              <div style={{
                height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#f1f5f9', fontSize: '3rem',
              }}>
                {m.mime_type?.startsWith('video/') ? '🎬' : '📄'}
              </div>
            )}
            <div className="card-body" style={{ padding: '0.75rem' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {m.original_name}
              </p>
              <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{formatSize(m.size)}</p>
              <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.5rem' }}>
                <button className="btn btn-sm btn-outline" onClick={() => copyUrl(m.url)} style={{ flex: 1, fontSize: '0.7rem' }}>
                  URL Kopyala
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(m.id)} style={{ fontSize: '0.7rem' }}>
                  Sil
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {media.length === 0 && !loading && (
        <p style={{ textAlign: 'center', color: '#9ca3af', marginTop: '2rem' }}>Henüz medya yüklenmemiş.</p>
      )}
    </div>
  );
}

export default MediaManagePage;

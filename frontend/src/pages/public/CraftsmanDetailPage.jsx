import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ContactInfo from '../../components/common/ContactInfo';
import ImageGallery from '../../components/common/ImageGallery';
import MediaPlayer from '../../components/common/MediaPlayer';
import api from '../../api/axios';

function CraftsmanDetailPage() {
  const { categorySlug, craftsmanSlug } = useParams();
  const [craftsman, setCraftsman] = useState(null);
  const [contents, setContents] = useState([]);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [craftsmanSlug]);

  const loadData = async () => {
    try {
      const { data: craftsmanData } = await api.get(`/craftsmen/${craftsmanSlug}`);
      setCraftsman(craftsmanData);

      const [contentsRes, mediaRes] = await Promise.all([
        api.get(`/content/craftsman/${craftsmanData.id}`),
        api.get('/media', { params: { craftsman_id: craftsmanData.id } }),
      ]);

      setContents(contentsRes.data);
      setMedia(mediaRes.data);
    } catch (err) {
      console.error('Failed to load craftsman:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!craftsman) return <div className="container"><p>Zanaatkar bulunamadı.</p></div>;

  const images = media.filter(m => m.mime_type?.startsWith('image/'));
  const videos = media.filter(m => m.mime_type?.startsWith('video/'));

  return (
    <>
      <SEOHead title={craftsman.name} description={craftsman.title} image={craftsman.profile_image} />
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ marginTop: '1rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
          <Link to="/zanaatkarlar" style={{ color: 'var(--primary-color)' }}>Zanaatkarlar</Link>
          {' / '}
          <Link to={`/zanaatkarlar/${categorySlug}`} style={{ color: 'var(--primary-color)' }}>
            {craftsman.category_name}
          </Link>
          {' / '}
          <span style={{ color: '#6b7280' }}>{craftsman.name}</span>
        </div>

        {/* Header */}
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {craftsman.profile_image && (
            <img
              src={craftsman.profile_image}
              alt={craftsman.name}
              style={{
                width: '200px',
                height: '200px',
                objectFit: 'cover',
                borderRadius: 'var(--radius)',
              }}
            />
          )}
          <div style={{ flex: 1, minWidth: '250px' }}>
            <h1 className="section-title">{craftsman.name}</h1>
            {craftsman.title && <p className="section-subtitle">{craftsman.title}</p>}
            <ContactInfo craftsman={craftsman} />
          </div>
        </div>

        {/* Blog Contents */}
        {contents.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            {contents.map((content) => (
              <article key={content.id} style={{ marginBottom: '2rem' }}>
                {content.title && (
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                    {content.title}
                  </h2>
                )}
                {content.content_html && (
                  <div dangerouslySetInnerHTML={{ __html: content.content_html }} />
                )}
                <div style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                  {content.author_name && `Yazar: ${content.author_name} · `}
                  {new Date(content.created_at).toLocaleDateString('tr-TR')}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Image Gallery */}
        {images.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Galeri</h2>
            <ImageGallery images={images} />
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Videolar</h2>
            <div className="grid-2">
              {videos.map((vid) => (
                <MediaPlayer key={vid.id} url={vid.url} title={vid.original_name} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default CraftsmanDetailPage;

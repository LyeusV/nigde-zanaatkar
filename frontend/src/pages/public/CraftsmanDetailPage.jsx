import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import sanitizeHtml from 'sanitize-html';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ContactInfo from '../../components/common/ContactInfo';
import ImageGallery from '../../components/common/ImageGallery';
import MediaPlayer from '../../components/common/MediaPlayer';
import api from '../../api/axios';

function CraftsmanDetailPage() {
  const { categorySlug, craftsmanSlug } = useParams();
  const [craftsman, setCraftsman] = useState(null);
  const [content, setContent] = useState(null);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [craftsmanSlug]);

  const loadData = async () => {
    try {
      const { data: craftsmanData } = await api.get(`/craftsmen/${craftsmanSlug}`);
      setCraftsman(craftsmanData);

      const [contentRes, mediaRes] = await Promise.all([
        api.get(`/content/craftsman/${craftsmanData.id}`),
        api.get('/media', { params: { craftsman_id: craftsmanData.id } }),
      ]);

      setContent(contentRes.data && Object.keys(contentRes.data).length > 0 ? contentRes.data : null);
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
          <Link to="/zanaatkarlar" style={{ color: 'var(--primary-color)' }}>
            Zanaatkarlar
          </Link>
          {' / '}
          <span style={{ color: 'var(--text-muted)' }}>{craftsman.category_name}</span>
          {' / '}
          <span style={{ color: 'var(--text-muted)' }}>{craftsman.name}</span>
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

        {/* Blog Content */}
        {content && content.is_published && content.content_html && (
          //  border: '1px solid var(--border-color)', borderRadius: 'var(--radius)', padding: '1rem', textAlign: 'center', boxShadow: 'var(--shadow)'
          <div
            className='card'
            style={{ marginTop: '2rem', marginBottom: '2rem', }}>
            {content.title && (
              <h2
                className="card-body"
                style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', textAlign: 'center' }}>
                {content.title}
              </h2>
            )}
            <div
              className="card-body"
              dangerouslySetInnerHTML={{
                __html: sanitizeHtml(content.content_html, {
                  allowedTags: [
                    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'p', 'a', 'ul', 'ol',
                    'nl', 'li', 'b', 'i', 'strong', 'em', 'strike', 'code', 'hr', 'br', 'div',
                    'table', 'thead', 'caption', 'tbody', 'tr', 'th', 'td', 'pre', 'iframe', 'span', 'img'
                  ],
                  allowedAttributes: {
                    a: [ 'href', 'name', 'target' ],
                    img: [ 'src', 'alt', 'title', 'width', 'height', 'loading' ],
                    iframe: [ 'src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen', 'sandbox', 'style' ],
                    '*': [ 'style', 'class', 'id', 'data-*' ]
                  },
                  allowedStyles: {
                    '*': {
                      // Allow everything Jodit might use for layout/bullets
                      'color': [/^#(?:[0-9a-f]{3}){1,2}$/i, /rgb\(\d+,\s*\d+,\s*\d+\)/i, /hsl\(\d+,\s*\d+%,\s*\d+%\)/i],
                      'background-color': [/^#(?:[0-9a-f]{3}){1,2}$/i, /rgb\(\d+,\s*\d+,\s*\d+\)/i, /hsl\(\d+,\s*\d+%,\s*\d+%\)/i],
                      'text-align': [/^left$/, /^right$/, /^center$/, /^justify$/],
                      'font-size': [/^\d+(?:px|em|rem|%)$/],
                      'padding-left': [/^\d+(?:px|em|rem|%)$/],
                      'margin-left': [/^\d+(?:px|em|rem|%)$/],
                      'list-style-type': [/^disc$/, /^circle$/, /^square$/, /^decimal$/, /^lower-alpha$/, /^upper-alpha$/],
                      'width': [/^\d+(?:px|em|rem|%)$/],
                      'height': [/^\d+(?:px|em|rem|%)$/],
                      'border': [/^.*$/]
                    }
                  },
                  allowedIframeHostnames: ['www.youtube.com', 'player.vimeo.com']
                })
              }}
            />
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

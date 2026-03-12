import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import api from '../../api/axios';

function CraftsmenListPage() {
  const { categorySlug } = useParams();
  const [craftsmen, setCraftsmen] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/categories/${categorySlug}`),
      api.get('/craftsmen', { params: { category_slug: categorySlug } }),
    ])
      .then(([catRes, craftsmenRes]) => {
        setCategory(catRes.data);
        setCraftsmen(craftsmenRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [categorySlug]);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <SEOHead
        title={category?.name || 'Zanaatkarlar'}
        description={category?.description}
      />
      <div className="container">
        <div style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>
          <Link to="/zanaatkarlar" style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>
            ← Kategoriler
          </Link>
        </div>

        <h1 className="section-title">{category?.name}</h1>
        {category?.description && <p className="section-subtitle">{category.description}</p>}

        <div className="grid-3">
          {craftsmen.map((c) => (
            <Link to={`/zanaatkarlar/${categorySlug}/${c.slug}`} key={c.id}>
              <div className="card">
                {c.profile_image && (
                  <img src={c.profile_image} alt={c.name} className="card-image" />
                )}
                <div className="card-body">
                  <h3 style={{ fontWeight: 700 }}>{c.name}</h3>
                  {c.title && (
                    <p style={{ fontSize: '0.9rem', color: '#6b7280', marginTop: '0.25rem' }}>
                      {c.title}
                    </p>
                  )}
                  {c.city && (
                    <p style={{ fontSize: '0.85rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                      📍 {c.city}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {craftsmen.length === 0 && (
          <p style={{ textAlign: 'center', color: '#9ca3af', marginTop: '2rem' }}>
            Bu kategoride henüz zanaatkar eklenmemiş.
          </p>
        )}
      </div>
    </>
  );
}

export default CraftsmenListPage;

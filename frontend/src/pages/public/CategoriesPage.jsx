import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import api from '../../api/axios';

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [craftsmen, setCraftsmen] = useState([]);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/categories'),
      api.get('/craftsmen')
    ])
      .then(([catRes, craftRes]) => {
        setCategories(catRes.data);
        setCraftsmen(craftRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const filteredCraftsmen = selectedCategorySlug
    ? craftsmen.filter((c) => c.category_slug === selectedCategorySlug)
    : craftsmen;

  return (
    <>
      <SEOHead title="Zanaatkarlar" description="Niğde'deki zanaatkarları kategorilere göre keşfedin" />
      <div className="container" style={{ marginBottom:'3rem' }}>
        <h1 className="section-title" style={{ marginTop: '1rem' }}>Zanaatkarlar</h1>
        <p className="section-subtitle">Kategorilere göre zanaatkarları keşfedin ve profillerini inceleyin.</p>

        <div className="craftsmen-mobile" style={{ display: 'flex', gap: '2rem' }}>
          {/* Kategori Filtreleri */}
          <div style={{
            display: 'flex',
            flex: 1,
            flexDirection: 'column',
            gap: '0.75rem',
            marginBottom: '2.5rem',
            border: '4px solid var(--border-color)',
            borderRadius: 'var(--radius)',
            padding: '1rem',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 700, fontSize: '1.2rem', }}><span> Kategoriler </span></div>
            <hr style={{ marginBottom: '1rem' }} />

            <button
              onClick={() => setSelectedCategorySlug(null)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.75rem 1.25rem',
                borderRadius: '20px',
                border: `1px solid var(--primary-color)`,
                background: selectedCategorySlug === null ? 'var(--primary-color)' : 'transparent',
                color: selectedCategorySlug === null ? '#111827' : 'var(--text-color)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                justifyContent: 'space-between'
              }}
            >
              Tümü <span style={{ color: 'var(--text-color)', background: 'var(--bg-alt)', padding: '0.4rem 0.8rem', borderRadius: '20px' }}>{craftsmen.length}</span>
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategorySlug(cat.slug)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '20px',
                  border: `1px solid ${selectedCategorySlug === cat.slug ? 'var(--primary-color)' : 'var(--border-color)'}`,
                  background: selectedCategorySlug === cat.slug ? 'var(--primary-color)' : 'var(--bg-alt)',
                  color: selectedCategorySlug === cat.slug ? '#111827' : 'var(--text-color)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  justifyContent: 'space-between'
                }}
              >
                {cat.icon && <span>{cat.icon}</span>}
                {cat.name} <span style={{ color: 'var(--text-color)', background: 'var(--bg-color)', padding: '0.4rem 0.8rem', borderRadius: '20px' }}>{craftsmen.filter((c) => c.category_slug === cat.slug).length}</span>
              </button>
            ))}
          </div>
          <div style={{ flex: 4 }}>
            {/* Zanaatkarlar Grid */}
            <div className="grid-3">
              {filteredCraftsmen.map((c) => (
                <Link to={`/zanaatkarlar/${c.category_slug}/${c.slug}`} key={c.id}>
                  <div className="card fade-in-up" style={{ height: '100%' }}>
                    {c.profile_image ? (
                      <div className="card-image-wrapper">
                        <img src={c.profile_image} alt={c.name} className="card-image" />
                      </div>
                    ) : (
                      <div className="card-image-wrapper" style={{ height: '220px', background: 'var(--bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '3rem', color: 'var(--border-color)' }}></span>
                      </div>
                    )}
                    <div className="card-body">
                      <span style={{
                        display: 'inline-block',
                        background: 'var(--primary-color)',
                        color: '#111827',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.6rem',
                        borderRadius: '12px',
                        marginBottom: '0.5rem',
                        width: 'fit-content'
                      }}>
                        {c.category_name}
                      </span>
                      <h3 style={{ fontWeight: 700 }}>{c.name}</h3>
                      {c.title && (
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                          {c.title}
                        </p>
                      )}
                      {c.city && (
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                          📍 {c.city}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {filteredCraftsmen.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', background: 'var(--card-bg)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Bu kategoride henüz bir zanaatkar bulunmamaktadır.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default CategoriesPage;

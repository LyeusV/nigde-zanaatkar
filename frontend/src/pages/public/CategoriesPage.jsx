import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import api from '../../api/axios';

function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/categories')
      .then(({ data }) => setCategories(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <SEOHead title="Zanaatkarlar" description="Niğde'deki zanaatkarları kategorilere göre keşfedin" />
      <div className="container">
        <h1 className="section-title" style={{ marginTop: '1rem' }}>Zanaatkarlar</h1>
        <p className="section-subtitle">Kategorilere göre zanaatkarları keşfedin</p>

        <div className="grid-3">
          {categories.map((cat) => (
            <Link to={`/zanaatkarlar/${cat.slug}`} key={cat.id}>
              <div className="card">
                {cat.image_url && (
                  <img src={cat.image_url} alt={cat.name} className="card-image" />
                )}
                <div className="card-body" style={{ textAlign: 'center' }}>
                  {cat.icon && <span style={{ fontSize: '2rem' }}>{cat.icon}</span>}
                  <h3 style={{ marginTop: '0.5rem', fontWeight: 700 }}>{cat.name}</h3>
                  {cat.description && (
                    <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#6b7280' }}>
                      {cat.description}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {categories.length === 0 && (
          <p style={{ textAlign: 'center', color: '#9ca3af', marginTop: '2rem' }}>
            Henüz kategori eklenmemiş.
          </p>
        )}
      </div>
    </>
  );
}

export default CategoriesPage;

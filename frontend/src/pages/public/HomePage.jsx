import { useState, useEffect } from 'react';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import api from '../../api/axios';
import { useTheme } from '../../context/ThemeContext';

function HomePage() {
  const { siteName, siteDescription } = useTheme();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/pages/home')
      .then(({ data }) => setPage(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <SEOHead title="Ana Sayfa" description={siteDescription} />
      <div className="container">
        {page?.content_html ? (
          <div dangerouslySetInnerHTML={{ __html: page.content_html }} />
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <h1 className="section-title">{siteName}</h1>
            <p className="section-subtitle">{siteDescription || 'Hoş geldiniz!'}</p>
          </div>
        )}
      </div>
    </>
  );
}

export default HomePage;

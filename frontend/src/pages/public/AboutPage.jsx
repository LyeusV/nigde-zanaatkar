import { useState, useEffect } from 'react';
import SEOHead from '../../components/common/SEOHead';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import api from '../../api/axios';

function AboutPage() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/pages/about')
      .then(({ data }) => setPage(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <SEOHead title="Hakkımızda" description={page?.meta_description} />
      <div className="container">
        <h1 className="section-title" style={{ marginTop: '1rem' }}>Hakkımızda</h1>
        {page?.content_html ? (
          <div dangerouslySetInnerHTML={{ __html: page.content_html }} style={{ marginTop: '1.5rem' }} />
        ) : (
          <p className="section-subtitle">Bu sayfa henüz düzenlenmemiş.</p>
        )}
      </div>
    </>
  );
}

export default AboutPage;

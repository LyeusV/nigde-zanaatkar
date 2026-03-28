import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead';
import { useTheme } from '../../context/ThemeContext';

function HomePage() {
  const { siteName, siteDescription } = useTheme();

  return (
    <>
      <SEOHead title="Ana Sayfa" description={siteDescription} />

      {/* Hero Section */}
      <section style={{
        padding: 'clamp(3rem, 10vw, 6rem) 1.5rem',
        textAlign: 'center',
        background: 'linear-gradient(to bottom, var(--bg-alt), var(--bg-color))',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Background Decorative Blobs */}
        <div style={{
          position: 'absolute', top: '-10%', left: '5%', width: 'clamp(150px, 30vw, 300px)', height: 'clamp(150px, 30vw, 300px)',
          background: 'var(--primary-color)', opacity: '0.1', filter: 'blur(80px)', borderRadius: '50%'
        }}></div>
        <div style={{
          position: 'absolute', bottom: '-5%', right: '5%', width: 'clamp(100px, 20vw, 250px)', height: 'clamp(100px, 20vw, 250px)',
          background: 'var(--accent-color)', opacity: '0.1', filter: 'blur(70px)', borderRadius: '50%'
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <h1 className="section-title fade-in-up" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Niğde'nin <span className="text-gradient">Zanaatkarlarını</span> Keşfedin
          </h1>
          <p className="section-subtitle fade-in-up delay-100" style={{ margin: '0 auto 2.5rem', fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', maxWidth: '700px' }}>
            Yılların birikimini sanata dönüştüren yerel ustalarımız, eşsiz el emekleriyle sitemizde sizlerle buluşuyor. Gerçek kaliteyi ustalardan öğrenin.
          </p>
          <div className="fade-in-up delay-200" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/zanaatkarlar" className="btn btn-primary btn-lg">
              Ustalara Göz At
            </Link>
            <Link to="/hakkimizda" className="btn btn-outline btn-lg">
              Hakkımızda
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="page-content3 container">

        <div style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '4rem' }}>
          <h2 className="section-title" style={{ fontSize: '2.5rem' }}>Neden Biz?</h2>
          <div style={{ width: '60px', height: '4px', background: 'var(--primary-color)', margin: '1rem auto', borderRadius: '2px' }}></div>
        </div>

        <div className="grid-3 fade-in-up delay-100 page-content3">
          <div className="card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-alt)' }}>
            <div style={{ width: '60px', height: '60px', background: 'var(--primary-color)', color: '#111827', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </div>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Kaliteli İşçilik</h3>
            <p style={{ color: 'var(--text-muted)' }}>Her bir zanaatkarımız kendi alanında yetkin ve güvenilir ustalardır.</p>
          </div>

          <div className="card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-alt)' }}>
            <div style={{ width: '60px', height: '60px', background: 'var(--accent-color)', color: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            </div>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Hızlı İletişim</h3>
            <p style={{ color: 'var(--text-muted)' }}>Ustalarımızla kolayca iletişime geçin, fiyat teklifi ve bilgi alın.</p>
          </div>

          <div className="card" style={{ padding: '2rem', textAlign: 'center', background: 'var(--bg-alt)' }}>
            <div style={{ width: '60px', height: '60px', background: 'var(--secondary-color)', color: '#fff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </div>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Yerel Destek</h3>
            <p style={{ color: 'var(--text-muted)' }}>Niğde'nin lokal ekonomisine katkıda bulunurken kaliteli hizmet alın.</p>
          </div>



        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '5rem 1.5rem',
        textAlign: 'center',
        background: 'var(--navbar-bg)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container fade-in-up" style={{ maxWidth: '800px' }}>
          <h2 className="section-title">Hemen Keşfetmeye Başlayın</h2>
          <p className="section-subtitle" style={{ margin: '1.5rem auto 2.5rem' }}>
            İhtiyacınıza en uygun ustayı bulmak için şimdi rehberimizi inceleyin.
          </p>
          <Link to="/zanaatkarlar" className="btn btn-primary btn-lg" style={{ padding: '1rem 3rem' }}>
            Rehbere Git
          </Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;

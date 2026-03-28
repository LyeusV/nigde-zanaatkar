import SEOHead from '../../components/common/SEOHead';
import { useTheme } from '../../context/ThemeContext';

function AboutPage() {
  const { siteName } = useTheme();

  return (
    <div style={{
      backgroundImage: 'linear-gradient(rgba(var(--bg-rgb), 0.8), rgba(var(--bg-rgb), 0.8)), url(/wallpaper.jpeg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh'
    }}>
      <SEOHead title="Hakkımızda" description={`${siteName} hakkında bilgiler ve misyonumuz.`} />

      {/* Header Banner */}

      <section style={{
        padding: '5rem 1.5rem',
        textAlign: 'center',
        background: 'transparent',
        borderBottom: '1px solid var(--border-color)',
        backdropFilter: 'blur(10px)'
      }}>

        <div className="container">
          <h1 className="section-title fade-in-up">Hakkımızda</h1>
          <p className="section-subtitle fade-in-up delay-100" style={{ margin: '1rem auto 0', maxWidth: '600px', color: 'var(--text-color)' }}>
            Niğde'nin köklü zanaatkar kültürünü dijital dünya ile buluşturan köprü.
          </p>
        </div>

      </section>

      {/* Main Content */}
      <section className="page-content container">
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          background: 'var(--card-bg)',
          padding: 'clamp(1.5rem, 5vw, 3rem)',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--card-shadow)',
          border: '1px solid var(--border-color)',
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(var(--card-bg-rgb), 0.9)'
        }} className="fade-in-up delay-200">

          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
            Biz Kimiz?
          </h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
            <strong>{siteName}</strong>, Niğde genelinde hizmet veren deneyimli zanaatkarları ve ustaları tek bir çatı altında toplamayı hedefleyen bir projedir. Amacımız, şehrimizin sahip olduğu el emeği değerleri korurken, vatandaşlarımızın ihtiyaç duydukları kaliteli hizmete kolayca ulaşmalarını sağlamaktır.
          </p>

          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
            Misyonumuz
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2.5rem' }}>
            <li style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--primary-color)', marginTop: '2px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-color)', marginBottom: '0.25rem' }}>Yerel Ekonomiye Destek</strong>
                <span style={{ color: 'var(--text-muted)' }}>Geleneksel mesleklerin yaşatılmasına ve ustalarımızın daha geniş kitlelere ulaşmasına katkı sağlamak.</span>
              </div>
            </li>
            <li style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--primary-color)', marginTop: '2px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-color)', marginBottom: '0.25rem' }}>Güvenilir Hizmet Ağı</strong>
                <span style={{ color: 'var(--text-muted)' }}>Müşteriler için doğru, ulaşılabilir ve kaliteli hizmet sunan ustalar ağını kurmak.</span>
              </div>
            </li>
            <li style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--primary-color)', marginTop: '2px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-color)', marginBottom: '0.25rem' }}>Modern Dijital Altyapı</strong>
                <span style={{ color: 'var(--text-muted)' }}>Şeffaf iletişim ve etkileşim için estetik ve kullanılabilir modern bir uygulama sunmak.</span>
              </div>
            </li>
          </ul>

          <div style={{
            background: 'var(--bg-alt)',
            padding: '2rem',
            borderRadius: 'var(--radius-sm)',
            borderLeft: '4px solid var(--primary-color)',
            marginTop: '2rem'
          }}>
            <p style={{ margin: 0, fontStyle: 'italic', color: 'var(--text-muted)' }}>
              "Niğde'nin değerlerine sahip çıkıyoruz."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;

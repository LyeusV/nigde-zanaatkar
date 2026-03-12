import { useTheme } from '../../context/ThemeContext';

function Footer() {
  const { siteName, getSetting } = useTheme();

  const email = getSetting('contact', 'contact_email');
  const phone = getSetting('contact', 'contact_phone');
  const address = getSetting('contact', 'contact_address');
  const instagram = getSetting('social', 'social_instagram');
  const facebook = getSetting('social', 'social_facebook');

  return (
    <footer style={{
      background: 'var(--footer-bg)',
      color: 'rgba(255,255,255,0.7)',
      padding: '3rem 0 1.5rem',
    }}>
      <div className="container">
        <div className="grid-3" style={{ marginBottom: '2rem' }}>
          <div>
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>{siteName}</h3>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
              Niğde'deki zanaatkarları tanıtan öğrenci projesi.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Hızlı Erişim</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
              <a href="/" style={{ color: 'rgba(255,255,255,0.7)' }}>Ana Sayfa</a>
              <a href="/hakkimizda" style={{ color: 'rgba(255,255,255,0.7)' }}>Hakkımızda</a>
              <a href="/zanaatkarlar" style={{ color: 'rgba(255,255,255,0.7)' }}>Zanaatkarlar</a>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', marginBottom: '1rem' }}>İletişim</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
              {email && <span>📧 {email}</span>}
              {phone && <span>📞 {phone}</span>}
              {address && <span>📍 {address}</span>}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '1.5rem',
          textAlign: 'center',
          fontSize: '0.85rem',
        }}>
          © {new Date().getFullYear()} {siteName}. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}

export default Footer;

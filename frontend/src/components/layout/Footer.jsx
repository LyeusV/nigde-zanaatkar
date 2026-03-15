import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

function Footer() {
  const { siteName, getSetting, siteDescription } = useTheme();

  const email = getSetting('contact', 'contact_email');
  const phone = getSetting('contact', 'contact_phone');
  const address = getSetting('contact', 'contact_address');
  const instagram = getSetting('social', 'social_instagram');
  const facebook = getSetting('social', 'social_facebook');

  return (
    <footer style={{
      background: 'var(--footer-bg)',
      color: 'var(--footer-text)',
      padding: '4rem 0 2rem',
      borderTop: '1px solid var(--border-color)',
    }}>
      <div className="container">
        <div className="grid-4" style={{ marginBottom: '3rem' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <h3 style={{ color: 'var(--text-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)', fontSize: '1.5rem' }}>
              {siteName}
            </h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '400px' }}>
              {siteDescription}
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              {instagram && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              )}
              {facebook && (
                <a href={facebook} target="_blank" rel="noopener noreferrer" className="btn-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)' }}>Hızlı Erişim</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
              <Link to="/" style={{ transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='var(--primary-color)'} onMouseOut={e=>e.target.style.color='inherit'}>Ana Sayfa</Link>
              <Link to="/hakkimizda" style={{ transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='var(--primary-color)'} onMouseOut={e=>e.target.style.color='inherit'}>Hakkımızda</Link>
              <Link to="/zanaatkarlar" style={{ transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='var(--primary-color)'} onMouseOut={e=>e.target.style.color='inherit'}>Zanaatkarlar</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-color)', marginBottom: '1.2rem', fontFamily: 'var(--font-heading)' }}>İletişim</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
              {email && <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> {email}</span>}
              {phone && <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> {phone}</span>}
              {address && <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', alignItems: 'flex-start' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginTop:'3px'}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> {address}</span>}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.9rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>© {new Date().getFullYear()} {siteName}. Tüm hakları saklıdır.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/hakkimizda">Gizlilik Politikası</Link>
            <Link to="/hakkimizda">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


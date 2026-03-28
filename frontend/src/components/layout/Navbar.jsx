import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const { siteName, themeMode, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className="navbar">
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '80px',
        position: 'relative',
      }}>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start', textDecoration: 'none' }}>
          <Link className="navbar-brand" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'start',
            // gap: '1rem',
            color: 'var(--text-color)',
            fontSize: '1.4rem',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.02em',
            lineHeight: '1.2',
          }}>
            {/* <span className="text-gradient" style={{ whiteSpace: 'nowrap' }}>{siteName}</span> */}
            {/* <span className="text-gradient" style={{ whiteSpace: 'nowrap' }}>Niğde</span> */}
            {/* <span className="text-gradient" style={{ whiteSpace: 'nowrap' }}>Zanaatkarlar Rehberi</span> */}
            <video
              src="/textb.webm"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Niğde Zanaatkarlar Rehberi"
              style={{
                height: '60px',
                width: 'auto',
                borderRadius: '12px',
                // boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                objectFit: 'contain'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          </Link>
        </div>



        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
          <div className={`navbar-links ${isMobileMenuOpen ? 'mobile-open' : ''}`} style={{
            flex: 1,
            display: 'flex',
            gap: '2.5rem',
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}>
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className='nav-link-text'>Ana Sayfa</span>
            </NavLink>
            <NavLink
              to="/hakkimizda"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className='nav-link-text'>Hakkımızda</span>
            </NavLink>
            <NavLink
              to="/zanaatkarlar"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className='nav-link-text'>Zanaatkarlar</span>
            </NavLink>
          </div>

          <button
            onClick={toggleTheme}
            className="btn-icon theme-btn"
            aria-label="Toggle Theme"
            style={{ background: 'transparent', border: 'none' }}
          >
            {themeMode === 'light' ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-color)' }}>
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-color)' }}>
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            )}
          </button>

          <button
            className="btn-icon hamburger-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ background: 'transparent', border: 'none', display: 'none' }}
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-color)' }}>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-color)' }}>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>

        </div>


      </div>
    </nav>
  );
}

export default Navbar;


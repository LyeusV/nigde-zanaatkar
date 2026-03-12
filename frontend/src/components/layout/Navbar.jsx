import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const { siteName, siteLogo } = useTheme();

  return (
    <nav className="navbar" style={{ background: 'var(--navbar-bg)' }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '70px',
      }}>
        <Link to="/" className="navbar-brand" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: '#fff',
          fontSize: '1.25rem',
          fontWeight: 700,
        }}>
          {siteLogo && (
            <img
              src={siteLogo}
              alt={siteName}
              style={{ height: '40px', width: 'auto' }}
            />
          )}
          <span>{siteName}</span>
        </Link>

        <div className="navbar-links" style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center',
        }}>
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              color: isActive ? 'var(--accent-color)' : 'rgba(255,255,255,0.8)',
              fontWeight: isActive ? 600 : 400,
              transition: 'var(--transition)',
            })}
          >
            Ana Sayfa
          </NavLink>
          <NavLink
            to="/hakkimizda"
            style={({ isActive }) => ({
              color: isActive ? 'var(--accent-color)' : 'rgba(255,255,255,0.8)',
              fontWeight: isActive ? 600 : 400,
              transition: 'var(--transition)',
            })}
          >
            Hakkımızda
          </NavLink>
          <NavLink
            to="/zanaatkarlar"
            style={({ isActive }) => ({
              color: isActive ? 'var(--accent-color)' : 'rgba(255,255,255,0.8)',
              fontWeight: isActive ? 600 : 400,
              transition: 'var(--transition)',
            })}
          >
            Zanaatkarlar
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

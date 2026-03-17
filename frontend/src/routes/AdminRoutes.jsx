import { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FaHome, FaCog, FaList, FaUsers, FaImage, FaFileAlt, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

function AdminRoutes() {
  const { isAuthenticated, loading, logout, user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { toggleTheme } = useTheme();

  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="admin-layout">
      {/* Mobile Nav Header */}
      <div className="admin-mobile-nav">
        <div style={{ fontWeight: 700, fontSize: '1.2rem' }}>🛠 Admin Panel</div>



        <button onClick={() => setIsSidebarOpen(true)} style={{ background: 'transparent', color: '#fff', border: 'none', fontSize: '1.5rem' }}>
          <FaBars />
        </button>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div className="mobile-overlay" onClick={closeSidebar}></div>
      )}

      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ fontSize: '1.2rem', margin: 0, padding: 0, border: 'none' }}>🛠 Admin Panel</h2>
          <button
            onClick={toggleTheme}
            className="btn-icon theme-btn"
            aria-label="Toggle Theme"
            style={{ border: 'none' }}
          ></button>
          <button className="hamburger-btn" onClick={closeSidebar} style={{ background: 'transparent', color: '#fff', border: 'none', fontSize: '1.2rem', display: 'none' /* handled by css */ }}>
            <FaTimes />
          </button>
        </div>
        <nav>
          <NavLink to="/admin" end className={({ isActive }) => isActive ? 'active' : ''} onClick={closeSidebar}>
            <FaHome /> Dashboard
          </NavLink>
          <NavLink to="/admin/kategoriler" className={({ isActive }) => isActive ? 'active' : ''} onClick={closeSidebar}>
            <FaList /> Kategoriler
          </NavLink>
          <NavLink to="/admin/zanaatkarlar" className={({ isActive }) => isActive ? 'active' : ''} onClick={closeSidebar}>
            <FaUsers /> Zanaatkarlar
          </NavLink>
          <NavLink to="/admin/medya" className={({ isActive }) => isActive ? 'active' : ''} onClick={closeSidebar}>
            <FaImage /> Medya
          </NavLink>
        </nav>
        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
          <div style={{ fontSize: '0.85rem', opacity: 0.5, marginBottom: '0.5rem' }}>
            {user?.username} ({user?.role})
          </div>
          <button onClick={() => { closeSidebar(); logout(); }} style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(239,68,68,0.2)', color: '#ef4444',
            padding: '0.5rem 1rem', borderRadius: '8px', width: '100%',
            fontSize: '0.9rem',
          }}>
            <FaSignOutAlt /> Çıkış Yap
          </button>
        </div>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminRoutes;

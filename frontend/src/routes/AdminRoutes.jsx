import { Navigate, Outlet } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FaHome, FaCog, FaList, FaUsers, FaImage, FaFileAlt, FaSignOutAlt } from 'react-icons/fa';

function AdminRoutes() {
  const { isAuthenticated, loading, logout, user } = useAuth();

  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>🛠 Admin Panel</h2>
        <nav>
          <NavLink to="/admin" end className={({ isActive }) => isActive ? 'active' : ''}>
            <FaHome /> Dashboard
          </NavLink>
          <NavLink to="/admin/kategoriler" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaList /> Kategoriler
          </NavLink>
          <NavLink to="/admin/zanaatkarlar" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaUsers /> Zanaatkarlar
          </NavLink>
          <NavLink to="/admin/medya" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaImage /> Medya
          </NavLink>
          <NavLink to="/admin/sayfalar" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaFileAlt /> Sayfalar
          </NavLink>
          <NavLink to="/admin/ayarlar" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaCog /> Ayarlar
          </NavLink>
        </nav>
        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
          <div style={{ fontSize: '0.85rem', opacity: 0.5, marginBottom: '0.5rem' }}>
            {user?.username} ({user?.role})
          </div>
          <button onClick={logout} style={{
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

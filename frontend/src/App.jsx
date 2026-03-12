import { Routes, Route } from 'react-router-dom';

// Layout
import Layout from './components/layout/Layout';

// Public Pages
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import CategoriesPage from './pages/public/CategoriesPage';
import CraftsmenListPage from './pages/public/CraftsmenListPage';
import CraftsmanDetailPage from './pages/public/CraftsmanDetailPage';

// Admin Pages
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import SettingsPage from './pages/admin/SettingsPage';
import CategoriesManagePage from './pages/admin/CategoriesManagePage';
import CraftsmenManagePage from './pages/admin/CraftsmenManagePage';
import ContentEditPage from './pages/admin/ContentEditPage';
import MediaManagePage from './pages/admin/MediaManagePage';
import PagesManagePage from './pages/admin/PagesManagePage';

// Route Guards
import AdminRoutes from './routes/AdminRoutes';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="hakkimizda" element={<AboutPage />} />
        <Route path="zanaatkarlar" element={<CategoriesPage />} />
        <Route path="zanaatkarlar/:categorySlug" element={<CraftsmenListPage />} />
        <Route path="zanaatkarlar/:categorySlug/:craftsmanSlug" element={<CraftsmanDetailPage />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" element={<LoginPage />} />
      <Route path="/admin" element={<AdminRoutes />}>
        <Route index element={<DashboardPage />} />
        <Route path="ayarlar" element={<SettingsPage />} />
        <Route path="kategoriler" element={<CategoriesManagePage />} />
        <Route path="zanaatkarlar" element={<CraftsmenManagePage />} />
        <Route path="icerik/:craftsmanId" element={<ContentEditPage />} />
        <Route path="medya" element={<MediaManagePage />} />
        <Route path="sayfalar" element={<PagesManagePage />} />
      </Route>
    </Routes>
  );
}

export default App;

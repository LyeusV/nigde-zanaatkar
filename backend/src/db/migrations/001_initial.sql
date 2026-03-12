-- =============================================
-- Niğde Zanaatkarlar Rehberi - Initial Migration
-- =============================================

-- Kullanıcılar (admin/editor)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'editor' CHECK (role IN ('admin', 'editor')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Site ayarları (dinamik key-value)
CREATE TABLE IF NOT EXISTS site_settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT NOT NULL,
    type VARCHAR(20) DEFAULT 'text' CHECK (type IN ('text', 'color', 'image', 'json', 'boolean', 'number')),
    group_name VARCHAR(50) DEFAULT 'general',
    description VARCHAR(300),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Kategoriler
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(100),
    image_url VARCHAR(500),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Zanaatkarlar
CREATE TABLE IF NOT EXISTS craftsmen (
    id SERIAL PRIMARY KEY,
    category_id INT REFERENCES categories(id) ON DELETE SET NULL,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) UNIQUE NOT NULL,
    title VARCHAR(300),
    profile_image VARCHAR(500),
    phone VARCHAR(30),
    whatsapp VARCHAR(30),
    address TEXT,
    city VARCHAR(100) DEFAULT 'Niğde',
    website VARCHAR(500),
    map_url VARCHAR(1000),
    social_media JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Zanaatkar detay içerikleri (blog benzeri - TipTap JSON)
CREATE TABLE IF NOT EXISTS craftsman_contents (
    id SERIAL PRIMARY KEY,
    craftsman_id INT REFERENCES craftsmen(id) ON DELETE CASCADE,
    title VARCHAR(500),
    content JSONB NOT NULL DEFAULT '{}',
    content_html TEXT DEFAULT '',
    author_id INT REFERENCES users(id) ON DELETE SET NULL,
    is_published BOOLEAN DEFAULT false,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Medya dosyaları
CREATE TABLE IF NOT EXISTS media (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(500) NOT NULL,
    original_name VARCHAR(500),
    mime_type VARCHAR(100),
    size INT,
    url VARCHAR(1000) NOT NULL,
    craftsman_id INT REFERENCES craftsmen(id) ON DELETE SET NULL,
    uploaded_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Statik sayfalar (Home, About vb.)
CREATE TABLE IF NOT EXISTS pages (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(300),
    content JSONB DEFAULT '{}',
    content_html TEXT DEFAULT '',
    meta_description VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_craftsmen_category ON craftsmen(category_id);
CREATE INDEX IF NOT EXISTS idx_craftsmen_slug ON craftsmen(slug);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_content_craftsman ON craftsman_contents(craftsman_id);
CREATE INDEX IF NOT EXISTS idx_media_craftsman ON media(craftsman_id);
CREATE INDEX IF NOT EXISTS idx_settings_key ON site_settings(key);
CREATE INDEX IF NOT EXISTS idx_settings_group ON site_settings(group_name);

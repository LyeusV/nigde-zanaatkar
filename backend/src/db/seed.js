const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '..', '..', '.env') });
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function seed() {
  const client = await pool.connect();
  try {
    console.log('🌱 Seeding database...');

    // ---- Admin User ----
    const passwordHash = await bcrypt.hash('admin123', 10);
    await client.query(`
      INSERT INTO users (username, email, password_hash, role)
      VALUES ('admin', 'admin@nzr.lyeusv.com', $1, 'admin')
      ON CONFLICT (username) DO NOTHING
    `, [passwordHash]);

    // ---- Site Settings ----
    const settings = [
      // General
      { key: 'site_name', value: 'Niğde Zanaatkarlar Rehberi', type: 'text', group_name: 'general', description: 'Site başlığı' },
      { key: 'site_description', value: 'Niğde\'deki zanaatkarları tanıtan öğrenci projesi', type: 'text', group_name: 'general', description: 'Site açıklaması' },
      { key: 'site_logo', value: '', type: 'image', group_name: 'general', description: 'Site logosu URL' },
      { key: 'site_favicon', value: '', type: 'image', group_name: 'general', description: 'Favicon URL' },

      // Theme colors
      { key: 'primary_color', value: '#2563eb', type: 'color', group_name: 'theme', description: 'Ana renk' },
      { key: 'secondary_color', value: '#7c3aed', type: 'color', group_name: 'theme', description: 'İkincil renk' },
      { key: 'accent_color', value: '#f59e0b', type: 'color', group_name: 'theme', description: 'Vurgu rengi' },
      { key: 'bg_color', value: '#ffffff', type: 'color', group_name: 'theme', description: 'Arka plan rengi' },
      { key: 'text_color', value: '#1f2937', type: 'color', group_name: 'theme', description: 'Metin rengi' },
      { key: 'navbar_bg', value: '#1e293b', type: 'color', group_name: 'theme', description: 'Navbar arka plan rengi' },
      { key: 'footer_bg', value: '#0f172a', type: 'color', group_name: 'theme', description: 'Footer arka plan rengi' },

      // Contact
      { key: 'contact_email', value: '', type: 'text', group_name: 'contact', description: 'İletişim e-posta' },
      { key: 'contact_phone', value: '', type: 'text', group_name: 'contact', description: 'İletişim telefon' },
      { key: 'contact_address', value: 'Niğde, Türkiye', type: 'text', group_name: 'contact', description: 'İletişim adres' },

      // Social
      { key: 'social_instagram', value: '', type: 'text', group_name: 'social', description: 'Instagram profil URL' },
      { key: 'social_facebook', value: '', type: 'text', group_name: 'social', description: 'Facebook sayfa URL' },
      { key: 'social_twitter', value: '', type: 'text', group_name: 'social', description: 'Twitter profil URL' },

      // SEO
      { key: 'meta_title', value: 'Niğde Zanaatkarlar Rehberi', type: 'text', group_name: 'seo', description: 'SEO başlık' },
      { key: 'meta_description', value: 'Niğde\'deki zanaatkarları keşfedin', type: 'text', group_name: 'seo', description: 'SEO açıklaması' },
    ];

    for (const s of settings) {
      await client.query(`
        INSERT INTO site_settings (key, value, type, group_name, description)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (key) DO NOTHING
      `, [s.key, s.value, s.type, s.group_name, s.description]);
    }

    // ---- Default Pages ----
    await client.query(`
      INSERT INTO pages (slug, title, content, content_html, meta_description)
      VALUES 
        ('home', 'Ana Sayfa', '{}', '<h1>Niğde Zanaatkarlar Rehberi</h1><p>Hoş geldiniz!</p>', 'Niğde zanaatkarlar rehberi ana sayfa'),
        ('about', 'Hakkımızda', '{}', '<h1>Hakkımızda</h1><p>Bu proje öğrenci ekibimiz tarafından geliştirilmektedir.</p>', 'Niğde zanaatkarlar rehberi hakkında')
      ON CONFLICT (slug) DO NOTHING
    `);

    console.log('✅ Seed completed successfully!');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch(() => process.exit(1));

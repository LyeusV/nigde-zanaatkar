# Niğde Zanaatkarlar Rehberi - API Dökümanı

Base URL: `http://localhost:5000/api`

## Authentication
| Method | Endpoint | Body | Auth | Açıklama |
|--------|----------|------|------|----------|
| POST | `/auth/login` | `{ username, password }` | - | Giriş yap, JWT token döner |
| POST | `/auth/register` | `{ username, email, password, role }` | Admin | Yeni kullanıcı oluştur |
| GET | `/auth/profile` | - | Token | Profil bilgisi |

## Site Settings
| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| GET | `/settings` | - | Public: grouped ayarlar |
| GET | `/settings/all` | Admin | Tüm ayarlar detaylı |
| GET | `/settings/group/:group` | Admin | Grup bazlı ayarlar |
| PUT | `/settings` | Admin | Tekil ayar upsert |
| PUT | `/settings/bulk` | Admin | Toplu güncelleme: `{ settings: [{key, value}] }` |

## Categories
| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| GET | `/categories` | - | Tüm kategoriler |
| GET | `/categories/:slug` | - | Kategori detay + craftsmen count |
| POST | `/categories` | Editor+ | `{ name, description, icon, image_url }` |
| PUT | `/categories/:id` | Editor+ | Güncelle |
| DELETE | `/categories/:id` | Admin | Sil |

## Craftsmen
| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| GET | `/craftsmen` | - | Tüm zanaatkarlar. Query: `?category_slug=`, `?search=` |
| GET | `/craftsmen/:slug` | - | Zanaatkar detay |
| POST | `/craftsmen` | Editor+ | `{ name, category_id, title, phone, whatsapp, address, ... }` |
| PUT | `/craftsmen/:id` | Editor+ | Güncelle |
| DELETE | `/craftsmen/:id` | Admin | Sil |

## Content (Craftsman Blog Entries)
| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| GET | `/content/craftsman/:id` | - | Zanaatkarın içerikleri |
| GET | `/content/:id` | - | Tekil içerik |
| POST | `/content` | Editor+ | `{ craftsman_id, title, content, content_html, is_published }` |
| PUT | `/content/:id` | Editor+ | Güncelle |
| DELETE | `/content/:id` | Admin | Sil |

## Media
| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| POST | `/media/upload` | Editor+ | `multipart/form-data`, field: `file` |
| POST | `/media/upload-multiple` | Editor+ | `multipart/form-data`, field: `files` (max 10) |
| GET | `/media` | Token | Query: `?craftsman_id=` |
| DELETE | `/media/:id` | Admin | Dosyayı diskten ve DB'den sil |

## Pages
| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| GET | `/pages` | - | Tüm sayfalar |
| GET | `/pages/:slug` | - | Slug ile sayfa (home, about) |
| POST | `/pages` | Admin | `{ slug, title, content, content_html }` |
| PUT | `/pages/:id` | Editor+ | Güncelle |

## Auth Header
```
Authorization: Bearer <jwt_token>
```

## Response Format
```json
// Success
{ "id": 1, "name": "...", ... }

// Error
{ "error": "Hata mesajı" }
```

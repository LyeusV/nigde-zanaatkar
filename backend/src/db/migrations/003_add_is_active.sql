-- Kategoriler ve Zanaatkarlar için is_active (aktif/pasif) alanı ekliyoruz.
ALTER TABLE categories ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;
ALTER TABLE craftsmen ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

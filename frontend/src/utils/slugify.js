/**
 * URL-safe slug oluşturur
 * Türkçe karakterleri ASCII'ye dönüştürür
 */
export function createSlug(text) {
  const turkishMap = {
    ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u',
    Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u',
  };

  return text
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, (char) => turkishMap[char] || char)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export default createSlug;

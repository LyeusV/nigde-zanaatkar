import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaGlobe, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

function ContactInfo({ craftsman }) {
  const { phone, whatsapp, address, website, map_url, social_media } = craftsman;

  const hasContact = phone || whatsapp || address || website;
  if (!hasContact) return null;

  return (
    <div className="card" style={{ marginTop: '1.5rem' }}>
      <div className="card-body">
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 700 }}>
          İletişim Bilgileri
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {phone && (
            <a href={`tel:${phone}`} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              color: 'var(--text-color)', fontSize: '0.95rem',
            }}>
              <FaPhone style={{ color: 'var(--primary-color)' }} />
              {phone}
            </a>
          )}

          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                color: '#25d366', fontSize: '0.95rem', fontWeight: 500,
              }}
            >
              <FaWhatsapp />
              WhatsApp ile İletişim
            </a>
          )}

          {address && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
              color: 'var(--text-color)', fontSize: '0.95rem',
            }}>
              <FaMapMarkerAlt style={{ color: 'var(--accent-color)', marginTop: '3px' }} />
              {address}
            </div>
          )}

          {website && (
            <a
              href={website.startsWith('http') ? website : `https://${website}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                color: 'var(--primary-color)', fontSize: '0.95rem',
              }}
            >
              <FaGlobe />
              Web Sitesi
            </a>
          )}

          {/* Social Media */}
          {social_media && Object.keys(social_media).length > 0 && (
            <div style={{
              display: 'flex', gap: '1rem', marginTop: '0.5rem',
              paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)',
            }}>
              {social_media.instagram && (
                <a href={social_media.instagram} target="_blank" rel="noopener noreferrer" style={{ color: '#e4405f', fontSize: '1.3rem' }}>
                  <FaInstagram />
                </a>
              )}
              {social_media.facebook && (
                <a href={social_media.facebook} target="_blank" rel="noopener noreferrer" style={{ color: '#1877f2', fontSize: '1.3rem' }}>
                  <FaFacebook />
                </a>
              )}
              {social_media.twitter && (
                <a href={social_media.twitter} target="_blank" rel="noopener noreferrer" style={{ color: '#1da1f2', fontSize: '1.3rem' }}>
                  <FaTwitter />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Map embed */}
        {map_url && (
          <div style={{ marginTop: '1rem', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
            <iframe
              src={map_url}
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Konum"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactInfo;

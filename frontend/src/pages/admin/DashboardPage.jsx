import { useState, useEffect } from 'react';
import api from '../../api/axios';

function DashboardPage() {
  const [stats, setStats] = useState({ categories: 0, craftsmen: 0, media: 0, pages: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/categories'),
      api.get('/craftsmen'),
      api.get('/pages'),
    ])
      .then(([catRes, craftRes, pageRes]) => {
        setStats({
          categories: catRes.data.length,
          craftsmen: craftRes.data.length,
          pages: pageRes.data.length,
        });
      })
      .catch(console.error);
  }, []);

  const cards = [
    { label: 'Kategoriler', value: stats.categories, emoji: '📂', color: '#3b82f6' },
    { label: 'Zanaatkarlar', value: stats.craftsmen, emoji: '👤', color: '#8b5cf6' },
    { label: 'Sayfalar', value: stats.pages, emoji: '📄', color: '#f59e0b' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>
        Dashboard
      </h1>

      <div className="grid-3">
        {cards.map((card) => (
          <div key={card.label} className="card" style={{ border: 'none' }}>
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '56px', height: '56px',
                borderRadius: '12px',
                background: `${card.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
              }}>
                {card.emoji}
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: card.color }}>
                  {card.value}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>{card.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;

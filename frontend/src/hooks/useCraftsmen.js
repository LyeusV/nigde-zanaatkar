import { useState, useEffect } from 'react';
import api from '../api/axios';

export function useCraftsmen({ categorySlug = null, search = null } = {}) {
  const [craftsmen, setCraftsmen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCraftsmen();
  }, [categorySlug, search]);

  const fetchCraftsmen = async () => {
    try {
      setLoading(true);
      const params = {};
      if (categorySlug) params.category_slug = categorySlug;
      if (search) params.search = search;
      const { data } = await api.get('/craftsmen', { params });
      setCraftsmen(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Zanaatkarlar yüklenemedi');
    } finally {
      setLoading(false);
    }
  };

  return { craftsmen, loading, error, refetch: fetchCraftsmen };
}

export default useCraftsmen;

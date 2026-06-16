import React, { useState, useEffect } from 'react';
import { Search, Star } from 'lucide-react';
import api from '../api/axios';

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchStores = async () => {
    try {
      const response = await api.get(`/stores${searchQuery ? `?search=${searchQuery}` : ''}`);
      setStores(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [searchQuery]);

  const handleRating = async (storeId, rating) => {
    try {
      await api.post('/ratings', { storeId, rating });
      fetchStores(); // refresh list to get updated ratings
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  const renderStars = (rating, storeId, isInteractive = false) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={isInteractive ? 24 : 16}
          fill={i <= rating ? "#f59e0b" : "transparent"}
          color={i <= rating ? "#f59e0b" : "var(--border-color)"}
          style={{ cursor: isInteractive ? 'pointer' : 'default', transition: 'all 0.2s' }}
          onClick={() => isInteractive && handleRating(storeId, i)}
        />
      );
    }
    return <div style={{ display: 'flex', gap: '4px' }}>{stars}</div>;
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Stores</h1>
        <div style={{ position: 'relative', width: '300px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search stores..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {loading ? (
        <div>Loading stores...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {stores.map(store => (
            <div key={store.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>{store.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>{store.address}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Overall Rating</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {renderStars(Math.round(store.overallRating), store.id, false)}
                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>{store.overallRating.toFixed(1)}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>({store.totalRatings})</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 'auto' }}>
                <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  {store.userRating ? 'Your Rating:' : 'Rate this store:'}
                </div>
                {renderStars(store.userRating || 0, store.id, true)}
              </div>
            </div>
          ))}
          {stores.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
              No stores found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StoreList;

import React, { useState, useEffect } from 'react';
import { Store, Star, Users } from 'lucide-react';
import api from '../api/axios';

const OwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get('/dashboard/owner');
        setDashboardData(response.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Store Owner Dashboard</h1>

      {dashboardData.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          <Store size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <h3>No stores assigned</h3>
          <p>You don't have any stores assigned to you yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {dashboardData.map(store => (
            <div key={store.storeId} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Store size={24} color="var(--primary-color)" />
                    {store.storeName}
                  </h2>
                </div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Average Rating</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Star size={20} fill="#f59e0b" color="#f59e0b" />
                      {store.averageRating.toFixed(1)}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total Ratings</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Users size={20} color="var(--primary-color)" />
                      {store.totalRatings}
                    </div>
                  </div>
                </div>
              </div>

              <h3>Recent Ratings</h3>
              {store.raters.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>No ratings yet for this store.</p>
              ) : (
                <div className="table-container" style={{ marginTop: '1rem' }}>
                  <table>
                    <thead>
                      <tr>
                        <th>User Name</th>
                        <th>Email</th>
                        <th>Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {store.raters.map((rater, idx) => (
                        <tr key={idx}>
                          <td>{rater.name}</td>
                          <td>{rater.email}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              {rater.rating} <Star size={14} fill="#f59e0b" color="#f59e0b" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;

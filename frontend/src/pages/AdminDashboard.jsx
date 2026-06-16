import React, { useState, useEffect } from 'react';
import { Users, Store, Star, Plus } from 'lucide-react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Forms state
  const [showAddUser, setShowAddUser] = useState(false);
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', address: '', phone: '', role: 'USER' });
  const [showAddStore, setShowAddStore] = useState(false);
  const [storeForm, setStoreForm] = useState({ name: '', email: '', address: '', ownerId: '' });

  const fetchData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        api.get('/dashboard/admin'),
        api.get('/users')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', userForm);
      setShowAddUser(false);
      setUserForm({ name: '', email: '', password: '', address: '', phone: '', role: 'USER' });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding user');
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await api.post('/stores', { ...storeForm, ownerId: parseInt(storeForm.ownerId) });
      setShowAddStore(false);
      setStoreForm({ name: '', email: '', address: '', ownerId: '' });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding store');
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  const owners = users.filter(u => u.role === 'OWNER');

  return (
    <div className="animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Users size={32} color="var(--primary-color)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Users</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.totalUsers}</div>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Store size={32} color="var(--success-color)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Stores</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.totalStores}</div>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Star size={32} color="#f59e0b" />
          </div>
          <div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Ratings</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.totalRatings}</div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button className="btn btn-primary" onClick={() => setShowAddUser(!showAddUser)}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add User
        </button>
        <button className="btn btn-secondary" onClick={() => setShowAddStore(!showAddStore)}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Store
        </button>
      </div>

      {/* Add User Form */}
      {showAddUser && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>Add New User</h3>
          <form onSubmit={handleAddUser} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <input type="text" className="form-input" placeholder="Name" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} required />
            <input type="email" className="form-input" placeholder="Email" value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} required />
            <input type="password" className="form-input" placeholder="Password" value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} required />
            <input type="text" className="form-input" placeholder="Address" value={userForm.address} onChange={e => setUserForm({...userForm, address: e.target.value})} required />
            <input type="tel" className="form-input" placeholder="Phone (Optional)" value={userForm.phone} onChange={e => setUserForm({...userForm, phone: e.target.value})} />
            <select className="form-select" value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})}>
              <option value="USER">Normal User</option>
              <option value="OWNER">Store Owner</option>
              <option value="ADMIN">System Admin</option>
            </select>
            <button type="submit" className="btn btn-primary">Save User</button>
          </form>
        </div>
      )}

      {/* Add Store Form */}
      {showAddStore && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>Add New Store</h3>
          <form onSubmit={handleAddStore} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <input type="text" className="form-input" placeholder="Store Name" value={storeForm.name} onChange={e => setStoreForm({...storeForm, name: e.target.value})} required />
            <input type="email" className="form-input" placeholder="Store Email" value={storeForm.email} onChange={e => setStoreForm({...storeForm, email: e.target.value})} required />
            <input type="text" className="form-input" placeholder="Store Address" value={storeForm.address} onChange={e => setStoreForm({...storeForm, address: e.target.value})} required />
            <select className="form-select" value={storeForm.ownerId} onChange={e => setStoreForm({...storeForm, ownerId: e.target.value})} required>
              <option value="">Select Store Owner</option>
              {owners.map(o => (
                <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
              ))}
            </select>
            <button type="submit" className="btn btn-primary">Save Store</button>
          </form>
        </div>
      )}

      {/* Users List */}
      <h2>User Directory</h2>
      <div className="table-container" style={{ marginTop: '1rem' }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || '-'}</td>
                <td>{user.address}</td>
                <td>
                  <span className={`badge badge-${user.role.toLowerCase()}`}>
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;

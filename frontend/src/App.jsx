import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StoreList from './pages/StoreList';
import OwnerDashboard from './pages/OwnerDashboard';
import Settings from './pages/Settings';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute roles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* User Routes */}
            <Route path="/stores" element={
              <ProtectedRoute roles={['ADMIN', 'USER']}>
                <StoreList />
              </ProtectedRoute>
            } />
            
            {/* Owner Routes */}
            <Route path="/owner" element={
              <ProtectedRoute roles={['OWNER']}>
                <OwnerDashboard />
              </ProtectedRoute>
            } />
            
            {/* Common Routes */}
            <Route path="/settings" element={
              <ProtectedRoute roles={['ADMIN', 'USER', 'OWNER']}>
                <Settings />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

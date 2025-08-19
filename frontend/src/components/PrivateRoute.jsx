import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * Usage:
 * <Route element={<PrivateRoute allowedRoles={['admin']} />}>
 *   <Route path="/admin" element={<AdminDashboard />} />
 * </Route>
 */
export default function PrivateRoute({ allowedRoles = [] }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

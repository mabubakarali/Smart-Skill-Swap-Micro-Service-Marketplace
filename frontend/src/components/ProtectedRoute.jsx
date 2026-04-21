import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const UserRoute = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="flex items-center justify-center p-8">Loading...</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export const AdminRoute = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="flex items-center justify-center p-8">Loading...</div>;
  return user && user.role === 'admin' ? <Outlet /> : <Navigate to="/admin-login" replace />;
};

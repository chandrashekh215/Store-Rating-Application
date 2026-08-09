import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import AdminUsersPage from '../pages/AdminUsersPage';
import AdminStoresPage from '../pages/AdminStoresPage';
import UserDetailPage from '../pages/UserDetailPage';
import NormalUserStoresPage from '../pages/NormalUserStoresPage';
import StoreOwnerDashboardPage from '../pages/StoreOwnerDashboardPage';
import UpdatePasswordPage from '../pages/UpdatePasswordPage';

const RootRedirect = () => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F4EE] text-[#64635E]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#1E3B2B] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs uppercase tracking-wider font-semibold">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  switch (user?.role) {
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    case 'store_owner':
      return <Navigate to="/store-owner/dashboard" replace />;
    case 'normal_user':
    default:
      return <Navigate to="/stores" replace />;
  }
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Root Path Redirect */}
      <Route path="/" element={<RootRedirect />} />

      {/* Public Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Admin Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/stores" element={<AdminStoresPage />} />
        <Route path="/admin/users/:id" element={<UserDetailPage />} />
      </Route>

      {/* Normal User Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={['normal_user']} />}>
        <Route path="/stores" element={<NormalUserStoresPage />} />
      </Route>

      {/* Store Owner Protected Routes */}
      <Route element={<ProtectedRoute allowedRoles={['store_owner']} />}>
        <Route path="/store-owner/dashboard" element={<StoreOwnerDashboardPage />} />
      </Route>

      {/* Shared Authenticated Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/update-password" element={<UpdatePasswordPage />} />
      </Route>

      {/* Fallback Catch-All */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

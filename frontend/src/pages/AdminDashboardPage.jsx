import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import StatCard from '../components/StatCard';
import { Users, Store, Star, ArrowRight } from 'lucide-react';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/dashboard');
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 pb-6 border-b border-[#E2DDD5]">
        <h1 className="font-serif text-3xl font-bold text-[#18181B] tracking-tight">System Admin Dashboard</h1>
        <p className="text-[#64635E] text-sm mt-1">Overview of platform metrics, user management, and registered stores</p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          {error}
        </div>
      )}

      {/* Metrics Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 bg-white border border-[#E2DDD5] animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total System Users" value={stats.totalUsers} icon={Users} />
          <StatCard title="Total Registered Stores" value={stats.totalStores} icon={Store} />
          <StatCard title="Total Ratings Submitted" value={stats.totalRatings} icon={Star} />
        </div>
      )}

      {/* Action Shortcut Cards */}
      <h3 className="font-serif text-xl font-bold text-[#18181B] mb-4">Management Modules</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2DDD5] rounded-none p-6 hover:border-[#1E3B2B] transition-all">
          <div className="w-10 h-10 rounded-sm bg-[#F7F4EE] border border-[#E2DDD5] text-[#1E3B2B] flex items-center justify-center mb-4">
            <Users size={20} strokeWidth={1.5} />
          </div>
          <h4 className="font-serif text-lg font-bold text-[#18181B] mb-1">User Management</h4>
          <p className="text-sm text-[#64635E] mb-6 leading-relaxed">
            View, search, filter, and sort all registered users (Admins, Normal Users, Store Owners). Add new user accounts with role assignment.
          </p>
          <Link
            to="/admin/users"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3B2B] hover:bg-[#162C20] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-all"
          >
            <span>Manage Users</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="bg-white border border-[#E2DDD5] rounded-none p-6 hover:border-[#1E3B2B] transition-all">
          <div className="w-10 h-10 rounded-sm bg-[#F7F4EE] border border-[#E2DDD5] text-[#1E3B2B] flex items-center justify-center mb-4">
            <Store size={20} strokeWidth={1.5} />
          </div>
          <h4 className="font-serif text-lg font-bold text-[#18181B] mb-1">Store Management</h4>
          <p className="text-sm text-[#64635E] mb-6 leading-relaxed">
            View, search, filter, and sort stores. Create new stores and assign them to registered store owners. View overall store ratings.
          </p>
          <Link
            to="/admin/stores"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E3B2B] hover:bg-[#162C20] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-all"
          >
            <span>Manage Stores</span>
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;

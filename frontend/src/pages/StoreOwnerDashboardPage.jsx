import React, { useEffect, useState } from 'react';
import api from '../services/api';
import RatingStars from '../components/RatingStars';
import DataTable from '../components/DataTable';
import { Store, Users, MapPin, Calendar } from 'lucide-react';

const StoreOwnerDashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await api.get('/store-owner/dashboard');
      if (response.data.success) {
        setDashboardData(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch store owner dashboard.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center text-[#64635E]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#1E3B2B] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs uppercase tracking-wider font-semibold">Loading store dashboard...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="p-4 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          {error}
        </div>
      </div>
    );
  }

  if (!dashboardData?.hasStore) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#18181B] rounded-none p-10 shadow-sm">
          <div className="w-12 h-12 rounded-sm bg-[#F7F4EE] border border-[#E2DDD5] text-[#1E3B2B] flex items-center justify-center mx-auto mb-4">
            <Store size={24} strokeWidth={1.5} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#18181B] mb-2">No Store Assigned Yet</h2>
          <p className="text-[#64635E] text-sm max-w-md mx-auto">
            Your store owner account is active, but a System Administrator has not assigned a store to your account yet.
          </p>
        </div>
      </div>
    );
  }

  const { store, averageRating, totalRatings, raters } = dashboardData;

  const columns = [
    {
      key: 'user_name',
      label: 'Customer Name',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-sm bg-[#1E3B2B]/10 text-[#1E3B2B] flex items-center justify-center font-bold text-xs font-serif">
            {row.user_name.charAt(0)}
          </div>
          <span className="font-semibold text-[#18181B]">{row.user_name}</span>
        </div>
      )
    },
    { key: 'user_email', label: 'Email Address', sortable: false },
    {
      key: 'rating_value',
      label: 'Submitted Rating',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-2">
          <RatingStars value={row.rating_value} showScore={false} size={15} />
          <span className="font-mono font-bold text-[#D97706] text-xs">{row.rating_value} / 5</span>
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date Rated',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-[#64635E]">
          <Calendar size={13} strokeWidth={1.5} />
          <span>{new Date(row.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Store Owner Header Banner */}
      <div className="mb-8 bg-white border border-[#E2DDD5] rounded-none p-8 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-sm bg-[#1E3B2B] text-white flex items-center justify-center font-bold">
              <Store size={22} strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#18181B] tracking-tight">{store.name}</h1>
              <p className="text-[#64635E] text-xs flex items-center gap-1 mt-0.5">
                <MapPin size={13} strokeWidth={1.5} />
                <span>{store.address}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Aggregate Store Rating Card */}
        <div className="bg-[#F7F4EE] border border-[#E2DDD5] rounded-none p-4 text-center min-w-[220px]">
          <span className="text-[11px] text-[#64635E] uppercase tracking-wider font-semibold block mb-1">
            Overall Store Rating
          </span>
          <div className="flex items-center justify-center my-1">
            <RatingStars value={averageRating} size={20} />
          </div>
          <span className="text-xs font-bold text-[#D97706] block mt-1 font-mono">
            {averageRating.toFixed(2)} / 5.0 ({totalRatings} rater{totalRatings === 1 ? '' : 's'})
          </span>
        </div>
      </div>

      {/* Raters Table Header */}
      <div className="mb-4">
        <h3 className="font-serif text-xl font-bold text-[#18181B] mb-1 flex items-center gap-2">
          <Users size={18} strokeWidth={1.5} className="text-[#1E3B2B]" />
          <span>Ratings & Customer Feedback</span>
        </h3>
        <p className="text-[#64635E] text-sm">Detailed list of users who submitted a rating for your store</p>
      </div>

      <DataTable columns={columns} data={raters} loading={false} />
    </div>
  );
};

export default StoreOwnerDashboardPage;

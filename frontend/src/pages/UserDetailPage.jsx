import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import RatingStars from '../components/RatingStars';
import { User, Mail, MapPin, Shield, Store, ArrowLeft } from 'lucide-react';

const UserDetailPage = () => {
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUserDetail();
  }, [id]);

  const fetchUserDetail = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/admin/users/${id}`);
      if (response.data.success) {
        setUserDetails(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch user details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 flex items-center justify-center text-[#64635E]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#1E3B2B] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs uppercase tracking-wider font-semibold">Loading user profile...</span>
        </div>
      </div>
    );
  }

  if (error || !userDetails) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link
          to="/admin/users"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-sm text-xs font-semibold uppercase tracking-wider border border-[#E2DDD5] transition-colors mb-6"
        >
          <ArrowLeft size={14} strokeWidth={1.5} /> Back to Users List
        </Link>
        <div className="p-4 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          {error || 'User not found.'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/admin/users"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-sm text-xs font-semibold uppercase tracking-wider border border-[#E2DDD5] transition-colors mb-6"
      >
        <ArrowLeft size={14} strokeWidth={1.5} /> Back to User List
      </Link>

      <div className="bg-white border border-[#18181B] rounded-none p-8 shadow-sm space-y-8">
        {/* Header Title */}
        <div className="flex items-center gap-4 pb-6 border-b border-[#E2DDD5]">
          <div className="w-12 h-12 rounded-sm bg-[#1E3B2B]/10 text-[#1E3B2B] border border-[#1E3B2B]/20 flex items-center justify-center font-bold text-xl font-serif">
            <User size={24} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#18181B]">{userDetails.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono text-[#64635E]">User ID: #{userDetails.id}</span>
              <span className="text-[#E2DDD5]">•</span>
              <span className="bg-[#1E3B2B]/10 text-[#1E3B2B] border border-[#1E3B2B]/20 text-[11px] px-2.5 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                {userDetails.role.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>

        {/* User Info Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#F7F4EE] rounded-none p-5 border border-[#E2DDD5]">
            <div className="flex items-center gap-2 text-[#64635E] text-xs font-semibold uppercase tracking-wider mb-2">
              <Mail size={15} strokeWidth={1.5} className="text-[#1E3B2B]" />
              <span>Email Address</span>
            </div>
            <p className="text-[#18181B] font-medium">{userDetails.email}</p>
          </div>

          <div className="bg-[#F7F4EE] rounded-none p-5 border border-[#E2DDD5]">
            <div className="flex items-center gap-2 text-[#64635E] text-xs font-semibold uppercase tracking-wider mb-2">
              <Shield size={15} strokeWidth={1.5} className="text-[#1E3B2B]" />
              <span>Account Role</span>
            </div>
            <p className="text-[#18181B] font-medium capitalize">{userDetails.role.replace('_', ' ')}</p>
          </div>

          <div className="md:col-span-2 bg-[#F7F4EE] rounded-none p-5 border border-[#E2DDD5]">
            <div className="flex items-center gap-2 text-[#64635E] text-xs font-semibold uppercase tracking-wider mb-2">
              <MapPin size={15} strokeWidth={1.5} className="text-[#1E3B2B]" />
              <span>Physical Address</span>
            </div>
            <p className="text-[#18181B] font-medium">{userDetails.address}</p>
          </div>
        </div>

        {/* Store Owner Section */}
        {userDetails.role === 'store_owner' && (
          <div className="pt-6 border-t border-[#E2DDD5]">
            <h3 className="font-serif text-lg font-bold text-[#18181B] mb-4 flex items-center gap-2">
              <Store size={18} strokeWidth={1.5} className="text-[#1E3B2B]" />
              <span>Assigned Store & Average Rating</span>
            </h3>

            {userDetails.storeDetails ? (
              <div className="bg-white border border-[#E2DDD5] rounded-none p-6 shadow-xs">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#18181B]">{userDetails.storeDetails.name}</h4>
                    <p className="text-xs text-[#64635E] mt-0.5">{userDetails.storeDetails.email}</p>
                    <p className="text-sm text-[#18181B] mt-2 flex items-center gap-1.5">
                      <MapPin size={14} strokeWidth={1.5} className="text-[#64635E]" />
                      <span>{userDetails.storeDetails.address}</span>
                    </p>
                  </div>

                  <div className="bg-[#F7F4EE] border border-[#E2DDD5] rounded-none p-4 text-center min-w-[200px]">
                    <span className="text-xs text-[#64635E] uppercase tracking-wider block font-semibold mb-1">
                      Store Average Rating
                    </span>
                    <div className="flex items-center justify-center my-1">
                      <RatingStars value={userDetails.storeDetails.averageRating} size={18} />
                    </div>
                    <span className="text-xs text-[#B45309] font-semibold block mt-1 font-mono">
                      Based on {userDetails.storeDetails.totalRatings} rating{userDetails.storeDetails.totalRatings === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#F7F4EE] border border-[#E2DDD5] rounded-none p-6 text-center text-[#64635E] text-sm">
                No store has been assigned to this Store Owner account yet.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetailPage;

import React, { useState, useEffect } from 'react';
import api from '../services/api';
import RatingStars from '../components/RatingStars';
import Modal from '../components/Modal';
import { Store, Search, MapPin, Star, Edit3, AlertCircle } from 'lucide-react';

const NormalUserStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Pagination Filters
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [pagination, setPagination] = useState({ page: 1, limit: 9, total: 0, totalPages: 1 });

  // Rating Modal State
  const [selectedStore, setSelectedStore] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');

  useEffect(() => {
    fetchStores();
  }, [pagination.page, filters]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        name: filters.name,
        address: filters.address
      };
      const response = await api.get('/stores', { params });
      if (response.data.success) {
        setStores(response.data.data.stores);
        setPagination((prev) => ({
          ...prev,
          total: response.data.data.total,
          totalPages: response.data.data.totalPages
        }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stores directory');
    } finally {
      setLoading(false);
    }
  };

  const openRatingModal = (store) => {
    setSelectedStore(store);
    setRatingValue(store.userRating ? store.userRating.rating_value : 5);
    setModalError('');
    setIsModalOpen(true);
  };

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStore) return;
    setModalError('');

    try {
      setRatingSubmitting(true);
      if (selectedStore.userRating) {
        await api.put(`/ratings/${selectedStore.userRating.id}`, {
          rating_value: ratingValue
        });
      } else {
        await api.post('/ratings', {
          store_id: selectedStore.id,
          rating_value: ratingValue
        });
      }
      setIsModalOpen(false);
      fetchStores();
    } catch (err) {
      setModalError(err.response?.data?.message || 'Failed to submit rating.');
    } finally {
      setRatingSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Content-Forward Editorial Header */}
      <div className="mb-8 border-b border-[#E2DDD5] pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1E3B2B]/10 text-[#1E3B2B] text-xs font-semibold uppercase tracking-wider rounded-full mb-3">
            <span>Verified Store Directory</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#18181B] tracking-tight">Explore Local Businesses</h1>
          <p className="text-[#64635E] text-sm mt-1 max-w-xl">
            Browse registered stores, inspect customer aggregate feedback, and submit your personal rating (1 to 5 stars).
          </p>
        </div>

        {/* Live Stats Count Ticker */}
        <div className="bg-white border border-[#E2DDD5] p-4 rounded-none min-w-[220px] text-right shadow-xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64635E] block">Directory Total</span>
          <span className="font-serif text-2xl font-bold text-[#18181B]">{pagination.total} Stores Registered</span>
        </div>
      </div>

      {/* Filter Inputs */}
      <div className="bg-white border border-[#E2DDD5] p-4 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative">
          <Search size={16} strokeWidth={1.5} className="absolute left-3 top-3 text-[#64635E]" />
          <input
            type="text"
            placeholder="Filter by store name..."
            value={filters.name}
            onChange={(e) => {
              setFilters({ ...filters, name: e.target.value });
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            className="w-full pl-9 pr-3.5 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>

        <div className="relative">
          <MapPin size={16} strokeWidth={1.5} className="absolute left-3 top-3 text-[#64635E]" />
          <input
            type="text"
            placeholder="Filter by store address..."
            value={filters.address}
            onChange={(e) => {
              setFilters({ ...filters, address: e.target.value });
              setPagination((prev) => ({ ...prev, page: 1 }));
            }}
            className="w-full pl-9 pr-3.5 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          {error}
        </div>
      )}

      {/* Store Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-56 bg-white border border-[#E2DDD5] animate-pulse"></div>
          ))}
        </div>
      ) : stores.length === 0 ? (
        <div className="bg-white border border-[#E2DDD5] rounded-none p-12 text-center text-[#64635E]">
          <Store size={40} strokeWidth={1.5} className="mx-auto mb-3 text-stone-400" />
          <p className="font-serif text-lg font-bold text-[#18181B]">No matching stores</p>
          <p className="text-xs mt-1">Try clearing or adjusting your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <div
              key={store.id}
              className="bg-white border border-[#E2DDD5] rounded-none p-6 shadow-xs flex flex-col justify-between hover:border-[#1E3B2B] transition-all group"
            >
              <div>
                {/* Store Header & Signature Overall Rating Badge */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-8 h-8 rounded-sm bg-[#1E3B2B]/10 text-[#1E3B2B] flex items-center justify-center font-bold shrink-0">
                    <Store size={18} strokeWidth={1.5} />
                  </div>
                  <div className="bg-[#F7F4EE] border border-[#E2DDD5] rounded-full px-3 py-1 flex items-center gap-1.5">
                    <Star size={13} strokeWidth={1.5} className="text-[#D97706] fill-[#D97706]" />
                    <span className="font-mono text-xs font-bold text-[#18181B]">
                      {store.averageRating.toFixed(1)}
                    </span>
                    <span className="text-[10px] text-[#64635E] font-sans">({store.totalRatings})</span>
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#18181B] group-hover:text-[#1E3B2B] transition-colors mb-1">
                  {store.name}
                </h3>

                <p className="text-xs text-[#64635E] flex items-start gap-1.5 mt-2 leading-relaxed">
                  <MapPin size={14} strokeWidth={1.5} className="shrink-0 mt-0.5 text-[#64635E]" />
                  <span>{store.address}</span>
                </p>
              </div>

              {/* User Rating Status & Actions */}
              <div className="mt-6 pt-4 border-t border-[#E2DDD5] flex items-center justify-between">
                {store.userRating ? (
                  <div className="bg-[#1E3B2B] text-white rounded-full px-3 py-1 flex items-center gap-1.5 shadow-xs">
                    <Star size={12} strokeWidth={1.5} className="text-[#D97706] fill-[#D97706]" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Your Rating: {store.userRating.rating_value}/5
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-[#64635E] italic">Not rated yet</span>
                )}

                <button
                  onClick={() => openRatingModal(store)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all ${
                    store.userRating
                      ? 'bg-stone-100 hover:bg-stone-200 text-[#18181B] border border-[#E2DDD5]'
                      : 'bg-[#1E3B2B] hover:bg-[#162C20] text-white'
                  }`}
                >
                  {store.userRating ? <Edit3 size={13} strokeWidth={1.5} /> : <Star size={13} strokeWidth={1.5} />}
                  <span>{store.userRating ? 'Edit' : 'Rate'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => setPagination((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
            disabled={pagination.page <= 1}
            className="px-3.5 py-1.5 bg-white border border-[#E2DDD5] text-[#18181B] hover:bg-stone-100 rounded-sm text-xs font-semibold disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-xs text-[#64635E] px-3">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            onClick={() => setPagination((prev) => ({ ...prev, page: Math.min(prev.totalPages, prev.page + 1) }))}
            disabled={pagination.page >= pagination.totalPages}
            className="px-3.5 py-1.5 bg-white border border-[#E2DDD5] text-[#18181B] hover:bg-stone-100 rounded-sm text-xs font-semibold disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {/* Submit / Modify Rating Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedStore?.userRating ? `Modify Rating for ${selectedStore?.name}` : `Submit Rating for ${selectedStore?.name}`}
        maxWidth="max-w-md"
      >
        {modalError && (
          <div className="mb-4 p-3 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle size={14} />
            <span>{modalError}</span>
          </div>
        )}

        <form onSubmit={handleRatingSubmit} className="space-y-6 text-center py-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64635E] mb-4">
              Select rating from 1 to 5 stars
            </p>
            <div className="flex justify-center">
              <RatingStars
                value={ratingValue}
                onChange={(val) => setRatingValue(val)}
                interactive={true}
                size={32}
                showScore={false}
              />
            </div>
            <p className="font-serif text-2xl font-bold text-[#D97706] mt-3">
              {ratingValue} / 5 Stars
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2DDD5]">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={ratingSubmitting}
              className="px-4 py-2 bg-[#1E3B2B] hover:bg-[#162C20] text-white rounded-sm text-xs font-semibold uppercase tracking-wider transition-all disabled:opacity-50"
            >
              {ratingSubmitting ? 'Submitting...' : selectedStore?.userRating ? 'Save Rating' : 'Submit Rating'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default NormalUserStoresPage;

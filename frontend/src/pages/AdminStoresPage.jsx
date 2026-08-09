import React, { useState, useEffect } from 'react';
import api from '../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import RatingStars from '../components/RatingStars';
import { Store, PlusCircle, AlertCircle, Building2 } from 'lucide-react';

const AdminStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Owners list for dropdown selection
  const [availableOwners, setAvailableOwners] = useState([]);

  // Filters & Pagination State
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sorting, setSorting] = useState({ sortBy: 'name', order: 'asc' });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });

  // Add Store Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newStore, setNewStore] = useState({
    name: '',
    email: '',
    address: '',
    owner_id: ''
  });
  const [formErrors, setFormErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [pagination.page, filters, sorting]);

  useEffect(() => {
    if (isAddModalOpen) {
      fetchOwners();
    }
  }, [isAddModalOpen]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        sortBy: sorting.sortBy,
        order: sorting.order,
        ...filters
      };
      const response = await api.get('/admin/stores', { params });
      if (response.data.success) {
        setStores(response.data.data.stores);
        setPagination((prev) => ({
          ...prev,
          total: response.data.data.total,
          totalPages: response.data.data.totalPages
        }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stores list');
    } finally {
      setLoading(false);
    }
  };

  const fetchOwners = async () => {
    try {
      const response = await api.get('/admin/users', { params: { role: 'store_owner', limit: 100 } });
      if (response.data.success) {
        setAvailableOwners(response.data.data.users);
      }
    } catch (err) {
      console.error('Failed to fetch available store owners', err);
    }
  };

  const handleFilterChange = (field, val) => {
    setFilters((prev) => ({ ...prev, [field]: val }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSort = (field, order) => {
    setSorting({ sortBy: field, order });
  };

  const handleAddStoreSubmit = async (e) => {
    e.preventDefault();
    setFormErrors([]);

    if (!newStore.name.trim() || !newStore.email.trim() || !newStore.address.trim()) {
      setFormErrors(['Store name, email, and address are required.']);
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        name: newStore.name.trim(),
        email: newStore.email.trim(),
        address: newStore.address.trim(),
        owner_id: newStore.owner_id ? parseInt(newStore.owner_id, 10) : null
      };

      const response = await api.post('/admin/stores', payload);
      if (response.data.success) {
        setIsAddModalOpen(false);
        setNewStore({ name: '', email: '', address: '', owner_id: '' });
        fetchStores();
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create store.';
      const errList = err.response?.data?.errors?.map((e) => e.msg) || [msg];
      setFormErrors(errList);
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Store Name',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-sm bg-[#1E3B2B]/10 text-[#1E3B2B] flex items-center justify-center font-bold">
            <Building2 size={15} strokeWidth={1.5} />
          </div>
          <span className="font-semibold text-[#18181B] font-serif">{row.name}</span>
        </div>
      )
    },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    {
      key: 'averageRating',
      label: 'Overall Rating',
      sortable: false,
      render: (row) => (
        <div>
          <RatingStars value={row.averageRating} showScore={true} size={15} />
          <span className="text-[11px] text-[#64635E] font-medium block mt-0.5">
            ({row.totalRatings} rating{row.totalRatings === 1 ? '' : 's'})
          </span>
        </div>
      )
    },
    {
      key: 'owner',
      label: 'Assigned Owner',
      sortable: false,
      render: (row) =>
        row.owner ? (
          <div className="text-xs">
            <span className="font-semibold text-[#18181B] block">{row.owner.name}</span>
            <span className="text-[#64635E]">{row.owner.email}</span>
          </div>
        ) : (
          <span className="text-xs text-[#B45309] font-medium italic">Unassigned</span>
        )
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 pb-6 border-b border-[#E2DDD5]">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#18181B] tracking-tight">Store Management</h1>
          <p className="text-[#64635E] text-sm mt-1">View registered stores, assigned owners, and aggregate store ratings</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1E3B2B] hover:bg-[#162C20] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-all"
        >
          <PlusCircle size={16} strokeWidth={1.5} />
          <span>Add New Store</span>
        </button>
      </div>

      {error && (
        <div className="mb-6 p-3.5 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="bg-white border border-[#E2DDD5] rounded-none p-4 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Name</label>
          <input
            type="text"
            placeholder="Search store name..."
            value={filters.name}
            onChange={(e) => handleFilterChange('name', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Email</label>
          <input
            type="text"
            placeholder="Search store email..."
            value={filters.email}
            onChange={(e) => handleFilterChange('email', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Address</label>
          <input
            type="text"
            placeholder="Search store address..."
            value={filters.address}
            onChange={(e) => handleFilterChange('address', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>
      </div>

      {/* Stores Data Table */}
      <DataTable
        columns={columns}
        data={stores}
        loading={loading}
        sorting={sorting}
        pagination={{
          ...pagination,
          onPageChange: (newPage) => setPagination((prev) => ({ ...prev, page: newPage }))
        }}
      />

      {/* Add Store Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Store" maxWidth="max-w-lg">
        {formErrors.length > 0 && (
          <div className="mb-4 p-3 rounded-sm bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
            {formErrors.map((err, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <AlertCircle size={14} />
                <span>{err}</span>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleAddStoreSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Store Name *</label>
            <input
              type="text"
              required
              value={newStore.name}
              onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
              placeholder="e.g. Tech Gadgets Store"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Store Contact Email *</label>
            <input
              type="email"
              required
              value={newStore.email}
              onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
              placeholder="contact@store.com"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            />
          </div>

          <div>
            <div className="flex justify-between">
              <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Store Address *</label>
              <span className="text-[11px] font-mono text-[#64635E]">{newStore.address.length} / 400</span>
            </div>
            <textarea
              required
              rows={2}
              value={newStore.address}
              onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
              placeholder="Full address (max 400 characters)"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">
              Assign Store Owner (Optional)
            </label>
            <select
              value={newStore.owner_id}
              onChange={(e) => setNewStore({ ...newStore, owner_id: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            >
              <option value="">Unassigned (Select later)</option>
              {availableOwners.map((owner) => (
                <option key={owner.id} value={owner.id}>
                  {owner.name} ({owner.email})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2DDD5]">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-[#1E3B2B] hover:bg-[#162C20] text-white rounded-sm text-xs font-semibold uppercase tracking-wider transition-all disabled:opacity-50"
            >
              {submitting ? 'Creating...' : 'Create Store'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminStoresPage;

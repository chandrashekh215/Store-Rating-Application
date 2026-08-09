import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { UserPlus, Eye, AlertCircle } from 'lucide-react';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Pagination State
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sorting, setSorting] = useState({ sortBy: 'created_at', order: 'desc' });
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });

  // Add User Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
    role: 'normal_user'
  });
  const [formErrors, setFormErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [pagination.page, filters, sorting]);

  const fetchUsers = async () => {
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
      const response = await api.get('/admin/users', { params });
      if (response.data.success) {
        setUsers(response.data.data.users);
        setPagination((prev) => ({
          ...prev,
          total: response.data.data.total,
          totalPages: response.data.data.totalPages
        }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch users list');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, val) => {
    setFilters((prev) => ({ ...prev, [field]: val }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleSort = (field, order) => {
    setSorting({ sortBy: field, order });
  };

  const validateUserForm = () => {
    const errs = [];
    if (newUser.name.trim().length < 20 || newUser.name.trim().length > 60) {
      errs.push('Name must be between 20 and 60 characters long.');
    }
    if (newUser.address.trim().length === 0 || newUser.address.length > 400) {
      errs.push('Address is required and must not exceed 400 characters.');
    }
    if (newUser.password.length < 8 || newUser.password.length > 16) {
      errs.push('Password must be between 8 and 16 characters long.');
    }
    if (!/[A-Z]/.test(newUser.password)) {
      errs.push('Password must contain at least one uppercase letter.');
    }
    if (!/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/.test(newUser.password)) {
      errs.push('Password must contain at least one special character.');
    }
    return errs;
  };

  const handleAddUserSubmit = async (e) => {
    e.preventDefault();
    setFormErrors([]);
    const clientErrs = validateUserForm();
    if (clientErrs.length > 0) {
      setFormErrors(clientErrs);
      return;
    }

    try {
      setSubmitting(true);
      const response = await api.post('/admin/users', newUser);
      if (response.data.success) {
        setIsAddModalOpen(false);
        setNewUser({ name: '', email: '', address: '', password: '', role: 'normal_user' });
        fetchUsers();
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create user.';
      const errList = err.response?.data?.errors?.map((e) => e.msg) || [msg];
      setFormErrors(errList);
    } finally {
      setSubmitting(false);
    }
  };

  const roleBadges = {
    admin: <span className="bg-[#1E3B2B]/10 text-[#1E3B2B] border border-[#1E3B2B]/20 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full">Admin</span>,
    store_owner: <span className="bg-[#D97706]/10 text-[#B45309] border border-[#D97706]/20 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full">Store Owner</span>,
    normal_user: <span className="bg-stone-200/80 text-stone-700 border border-stone-300 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full">Normal User</span>
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (row) => roleBadges[row.role] || row.role
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (row) => (
        <Link
          to={`/admin/users/${row.id}`}
          className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-stone-100 text-[#1E3B2B] rounded-sm text-xs font-semibold border border-[#E2DDD5] transition-colors"
        >
          <Eye size={13} strokeWidth={1.5} />
          <span>Details</span>
        </Link>
      )
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 pb-6 border-b border-[#E2DDD5]">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#18181B] tracking-tight">User Management</h1>
          <p className="text-[#64635E] text-sm mt-1">Manage system administrators, store owners, and normal users</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1E3B2B] hover:bg-[#162C20] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-all"
        >
          <UserPlus size={16} strokeWidth={1.5} />
          <span>Add New User</span>
        </button>
      </div>

      {error && (
        <div className="mb-6 p-3.5 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          {error}
        </div>
      )}

      {/* Filter Control Inputs */}
      <div className="bg-white border border-[#E2DDD5] rounded-none p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Name</label>
          <input
            type="text"
            placeholder="Search name..."
            value={filters.name}
            onChange={(e) => handleFilterChange('name', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Email</label>
          <input
            type="text"
            placeholder="Search email..."
            value={filters.email}
            onChange={(e) => handleFilterChange('email', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Address</label>
          <input
            type="text"
            placeholder="Search address..."
            value={filters.address}
            onChange={(e) => handleFilterChange('address', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#64635E] uppercase tracking-wider mb-1">Filter Role</label>
          <select
            value={filters.role}
            onChange={(e) => handleFilterChange('role', e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="store_owner">Store Owner</option>
            <option value="normal_user">Normal User</option>
          </select>
        </div>
      </div>

      {/* Users Data Table */}
      <DataTable
        columns={columns}
        data={users}
        loading={loading}
        sorting={sorting}
        pagination={{
          ...pagination,
          onPageChange: (newPage) => setPagination((prev) => ({ ...prev, page: newPage }))
        }}
      />

      {/* Add User Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create New User Account" maxWidth="max-w-lg">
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

        <form onSubmit={handleAddUserSubmit} className="space-y-4">
          <div>
            <div className="flex justify-between">
              <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Full Name *</label>
              <span className="text-[11px] font-mono text-[#64635E]">{newUser.name.trim().length} / 60 (min 20)</span>
            </div>
            <input
              type="text"
              required
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              placeholder="e.g. Johnathan Alexander Smith (min 20 chars)"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              placeholder="name@example.com"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Address *</label>
            <textarea
              required
              rows={2}
              value={newUser.address}
              onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
              placeholder="Full address (max 400 chars)"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">Password *</label>
            <input
              type="password"
              required
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              placeholder="8-16 chars, 1 uppercase, 1 special char"
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1">User Role *</label>
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] text-sm focus:outline-none focus:border-[#1E3B2B]"
            >
              <option value="normal_user">Normal User</option>
              <option value="store_owner">Store Owner</option>
              <option value="admin">System Administrator</option>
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
              {submitting ? 'Creating...' : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminUsersPage;

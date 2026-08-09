import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, Users, LayoutDashboard, Key, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <span className="bg-[#1E3B2B]/10 text-[#1E3B2B] border border-[#1E3B2B]/20 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full">System Admin</span>;
      case 'store_owner':
        return <span className="bg-[#D97706]/10 text-[#B45309] border border-[#D97706]/20 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full">Store Owner</span>;
      case 'normal_user':
      default:
        return <span className="bg-stone-200/80 text-stone-700 border border-stone-300 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full">User</span>;
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#F7F4EE] border-b border-[#E2DDD5] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Editorial Header */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-sm bg-[#1E3B2B] flex items-center justify-center text-[#F7F4EE]">
                <Store size={18} strokeWidth={1.5} />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-[#18181B] group-hover:text-[#1E3B2B] transition-colors">
                Store<span className="italic font-normal text-[#1E3B2B]">Rating</span>
              </span>
            </Link>

            {/* Navigation Tabs based on Role */}
            <div className="hidden md:flex items-center gap-2">
              {user.role === 'admin' && (
                <>
                  <Link
                    to="/admin/dashboard"
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-sm font-medium transition-all ${
                      isActive('/admin/dashboard')
                        ? 'bg-[#1E3B2B] text-white'
                        : 'text-[#64635E] hover:text-[#18181B] hover:bg-[#E2DDD5]/40'
                    }`}
                  >
                    <LayoutDashboard size={15} strokeWidth={1.5} />
                    Dashboard
                  </Link>

                  <Link
                    to="/admin/users"
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-sm font-medium transition-all ${
                      isActive('/admin/users')
                        ? 'bg-[#1E3B2B] text-white'
                        : 'text-[#64635E] hover:text-[#18181B] hover:bg-[#E2DDD5]/40'
                    }`}
                  >
                    <Users size={15} strokeWidth={1.5} />
                    Users
                  </Link>

                  <Link
                    to="/admin/stores"
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-sm font-medium transition-all ${
                      isActive('/admin/stores')
                        ? 'bg-[#1E3B2B] text-white'
                        : 'text-[#64635E] hover:text-[#18181B] hover:bg-[#E2DDD5]/40'
                    }`}
                  >
                    <Store size={15} strokeWidth={1.5} />
                    Stores
                  </Link>
                </>
              )}

              {user.role === 'normal_user' && (
                <Link
                  to="/stores"
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-sm font-medium transition-all ${
                    isActive('/stores')
                      ? 'bg-[#1E3B2B] text-white'
                      : 'text-[#64635E] hover:text-[#18181B] hover:bg-[#E2DDD5]/40'
                  }`}
                >
                  <Store size={15} strokeWidth={1.5} />
                  Browse Stores
                </Link>
              )}

              {user.role === 'store_owner' && (
                <Link
                  to="/store-owner/dashboard"
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-sm font-medium transition-all ${
                    isActive('/store-owner/dashboard')
                      ? 'bg-[#1E3B2B] text-white'
                      : 'text-[#64635E] hover:text-[#18181B] hover:bg-[#E2DDD5]/40'
                  }`}
                >
                  <LayoutDashboard size={15} strokeWidth={1.5} />
                  Store Dashboard
                </Link>
              )}
            </div>
          </div>

          {/* Right Section: User details & Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-[#18181B] max-w-[180px] truncate" title={user.name}>
                  {user.name}
                </span>
                {getRoleBadge(user.role)}
              </div>
              <span className="text-xs text-[#64635E] truncate max-w-[180px]">{user.email}</span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/update-password"
                title="Update Password"
                className={`p-2 rounded-sm text-[#64635E] hover:text-[#18181B] hover:bg-[#E2DDD5]/40 transition-colors ${
                  isActive('/update-password') ? 'bg-[#E2DDD5] text-[#18181B]' : ''
                }`}
              >
                <Key size={17} strokeWidth={1.5} />
              </Link>

              <button
                onClick={handleLogout}
                title="Logout"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-200 border border-stone-300 transition-colors"
              >
                <LogOut size={14} strokeWidth={1.5} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

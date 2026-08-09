import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password) {
      setErrorMsg('Please enter both email address and password.');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      switch (result.user.role) {
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'store_owner':
          navigate('/store-owner/dashboard');
          break;
        case 'normal_user':
        default:
          navigate('/stores');
          break;
      }
    } else {
      setErrorMsg(result.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F7F4EE]">
      <div className="w-full max-w-md bg-white border border-[#18181B] rounded-none p-8 shadow-sm">
        {/* Brand Header */}
        <div className="text-center mb-8 border-b border-[#E2DDD5] pb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-sm bg-[#1E3B2B] flex items-center justify-center text-[#F7F4EE]">
            <Store size={24} strokeWidth={1.5} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#18181B] tracking-tight">Welcome Back</h2>
          <p className="text-xs text-[#64635E] mt-1 font-sans">Sign in to your StoreRating account</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
            <AlertCircle size={16} strokeWidth={1.5} className="shrink-0 mt-0.5 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64635E]">
                <Mail size={16} strokeWidth={1.5} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64635E]">
                <Lock size={16} strokeWidth={1.5} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-[#1E3B2B] hover:bg-[#162C20] text-white font-semibold text-sm rounded-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn size={16} strokeWidth={1.5} />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[#E2DDD5] pt-5">
          <p className="text-xs text-[#64635E]">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-[#1E3B2B] hover:underline">
              Sign Up as Normal User
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

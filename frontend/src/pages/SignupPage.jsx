import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, User, Mail, MapPin, Lock, UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: ''
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [validationErrors, setValidationErrors] = useState([]);
  const { signup, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateFrontend = () => {
    const errors = [];
    if (formData.name.trim().length < 20 || formData.name.trim().length > 60) {
      errors.push('Name must be between 20 and 60 characters long.');
    }
    if (formData.address.trim().length === 0 || formData.address.length > 400) {
      errors.push('Address is required and must not exceed 400 characters.');
    }
    if (formData.password.length < 8 || formData.password.length > 16) {
      errors.push('Password must be between 8 and 16 characters long.');
    }
    if (!/[A-Z]/.test(formData.password)) {
      errors.push('Password must contain at least one uppercase letter.');
    }
    if (!/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/.test(formData.password)) {
      errors.push('Password must contain at least one special character.');
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setValidationErrors([]);

    const clientErrors = validateFrontend();
    if (clientErrors.length > 0) {
      setValidationErrors(clientErrors);
      return;
    }

    const result = await signup(formData);
    if (result.success) {
      navigate('/stores');
    } else {
      setErrorMsg(result.message || 'Signup failed.');
      if (result.errors && result.errors.length > 0) {
        setValidationErrors(result.errors.map(err => `${err.field ? err.field + ': ' : ''}${err.msg}`));
      }
    }
  };

  const isNameLengthValid = formData.name.trim().length >= 20 && formData.name.trim().length <= 60;
  const isPasswordLengthValid = formData.password.length >= 8 && formData.password.length <= 16;
  const hasUppercase = /[A-Z]/.test(formData.password);
  const hasSpecial = /[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/.test(formData.password);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F7F4EE] my-8">
      <div className="w-full max-w-lg bg-white border border-[#18181B] rounded-none p-8 shadow-sm">
        {/* Brand Header */}
        <div className="text-center mb-8 border-b border-[#E2DDD5] pb-6">
          <div className="w-12 h-12 mx-auto mb-3 rounded-sm bg-[#1E3B2B] flex items-center justify-center text-[#F7F4EE]">
            <Store size={24} strokeWidth={1.5} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#18181B] tracking-tight">Create an Account</h2>
          <p className="text-xs text-[#64635E] mt-1 font-sans">Sign up as a Normal User to rate local stores</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
            <AlertCircle size={16} strokeWidth={1.5} className="shrink-0 mt-0.5 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {validationErrors.length > 0 && (
          <div className="mb-6 p-3.5 rounded-sm bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
            {validationErrors.map((err, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <AlertCircle size={14} strokeWidth={1.5} />
                <span>{err}</span>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Full Name <span className="text-rose-600">*</span>
              </label>
              <span className={`text-[11px] font-mono ${isNameLengthValid ? 'text-emerald-700 font-semibold' : 'text-[#64635E]'}`}>
                {formData.name.trim().length} / 60 (min 20)
              </span>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64635E]">
                <User size={16} strokeWidth={1.5} />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Johnathan Alexander Smith (min 20 chars)"
                required
                className={`w-full pl-9 pr-3.5 py-2.5 bg-white border rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B] ${
                  formData.name.length > 0 && !isNameLengthValid
                    ? 'border-amber-400 focus:border-amber-600'
                    : 'border-[#E2DDD5]'
                }`}
              />
            </div>
            <p className="text-[11px] text-[#64635E] mt-1">Must be between 20 and 60 characters long.</p>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-1">
              Email Address <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64635E]">
                <Mail size={16} strokeWidth={1.5} />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                required
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Address <span className="text-rose-600">*</span>
              </label>
              <span className="text-[11px] font-mono text-[#64635E]">{formData.address.length} / 400</span>
            </div>
            <div className="relative">
              <div className="absolute top-2.5 left-3 text-[#64635E] pointer-events-none">
                <MapPin size={16} strokeWidth={1.5} />
              </div>
              <textarea
                name="address"
                rows={2}
                value={formData.address}
                onChange={handleChange}
                placeholder="Full address (max 400 characters)"
                required
                className="w-full pl-9 pr-3.5 py-2 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B] resize-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#18181B] mb-1">
              Password <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#64635E]">
                <Lock size={16} strokeWidth={1.5} />
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>

            {/* Password Validation Hints */}
            <div className="grid grid-cols-3 gap-2 mt-2 text-[11px]">
              <div className={`flex items-center gap-1 ${isPasswordLengthValid ? 'text-emerald-700 font-semibold' : 'text-[#64635E]'}`}>
                <CheckCircle2 size={12} strokeWidth={2} />
                <span>8–16 Chars</span>
              </div>
              <div className={`flex items-center gap-1 ${hasUppercase ? 'text-emerald-700 font-semibold' : 'text-[#64635E]'}`}>
                <CheckCircle2 size={12} strokeWidth={2} />
                <span>1 Uppercase</span>
              </div>
              <div className={`flex items-center gap-1 ${hasSpecial ? 'text-emerald-700 font-semibold' : 'text-[#64635E]'}`}>
                <CheckCircle2 size={12} strokeWidth={2} />
                <span>1 Special Char</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 mt-2 bg-[#1E3B2B] hover:bg-[#162C20] text-white font-semibold text-sm rounded-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <UserPlus size={16} strokeWidth={1.5} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-[#E2DDD5] pt-4">
          <p className="text-xs text-[#64635E]">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-[#1E3B2B] hover:underline">
              Sign In Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

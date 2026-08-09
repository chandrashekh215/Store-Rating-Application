import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Key, Lock, CheckCircle2, AlertCircle, Check } from 'lucide-react';

const UpdatePasswordPage = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { updatePassword } = useAuth();

  const isPasswordLengthValid = newPassword.length >= 8 && newPassword.length <= 16;
  const hasUppercase = /[A-Z]/.test(newPassword);
  const hasSpecial = /[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/.test(newPassword);
  const doPasswordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setErrorMsg('');

    if (!isPasswordLengthValid || !hasUppercase || !hasSpecial) {
      setErrorMsg('New password does not satisfy complexity requirements.');
      return;
    }

    if (!doPasswordsMatch) {
      setErrorMsg('New password and password confirmation do not match.');
      return;
    }

    try {
      setLoading(true);
      const result = await updatePassword(oldPassword, newPassword);
      if (result.success) {
        setMessage('Password updated successfully!');
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setErrorMsg(result.message || 'Failed to update password.');
      }
    } catch (err) {
      setErrorMsg('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="bg-white border border-[#18181B] rounded-none p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#E2DDD5]">
          <div className="w-10 h-10 rounded-sm bg-[#1E3B2B]/10 text-[#1E3B2B] border border-[#1E3B2B]/20 flex items-center justify-center font-bold">
            <Key size={20} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#18181B]">Update Password</h1>
            <p className="text-xs text-[#64635E]">Change your account access password</p>
          </div>
        </div>

        {message && (
          <div className="mb-6 p-3.5 rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <Check size={16} strokeWidth={2} />
            <span>{message}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-sm bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle size={16} strokeWidth={1.5} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1.5">
              Current Password *
            </label>
            <div className="relative">
              <Lock size={16} strokeWidth={1.5} className="absolute left-3 top-3 text-[#64635E]" />
              <input
                type="password"
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1.5">
              New Password *
            </label>
            <div className="relative">
              <Lock size={16} strokeWidth={1.5} className="absolute left-3 top-3 text-[#64635E]" />
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>

            {/* Complexity Indicators */}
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

          <div>
            <label className="block text-xs font-semibold text-[#18181B] uppercase tracking-wider mb-1.5">
              Confirm New Password *
            </label>
            <div className="relative">
              <Lock size={16} strokeWidth={1.5} className="absolute left-3 top-3 text-[#64635E]" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3.5 py-2.5 bg-white border border-[#E2DDD5] rounded-sm text-[#18181B] placeholder-stone-400 text-sm focus:outline-none focus:border-[#1E3B2B]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-[#1E3B2B] hover:bg-[#162C20] text-white font-semibold text-sm rounded-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePasswordPage;

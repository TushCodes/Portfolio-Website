/**
 * Admin Login Page
 * ----------------
 * The entry point for the admin dashboard.
 * Renders a clean login form and dispatches the login Redux action.
 *
 * On success, the user is redirected to /admin/dashboard.
 * Error messages are shown inline.
 */

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../store/slices/authSlice';
import { FiLock, FiUser, FiEye, FiEyeOff } from 'react-icons/fi';

export default function AdminLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, accessToken } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  // If already logged in, skip to dashboard
  useEffect(() => {
    if (accessToken) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [accessToken, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'repeating-linear-gradient(135deg, #C59B32 0, #C59B32 1px, transparent 0, transparent 50%)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="font-serif text-3xl text-white">
            Tushar<span className="text-gold">.</span>
          </span>
          <p className="text-mist text-sm mt-2 tracking-wider">Admin Dashboard</p>
        </div>

        {/* Login card */}
        <div className="bg-ink-light border border-ink-border rounded-lg p-8">
          <h1 className="text-white font-semibold text-lg mb-6">Sign In</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-xs text-mist font-medium mb-2 uppercase tracking-wider">
                Username
              </label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist/50" size={15} />
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  autoComplete="username"
                  placeholder="admin"
                  className="w-full bg-ink border border-ink-border rounded px-4 py-3 pl-10 text-white text-sm placeholder-mist/30 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs text-mist font-medium mb-2 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist/50" size={15} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-ink border border-ink-border rounded px-4 py-3 pl-10 pr-10 text-white text-sm placeholder-mist/30 focus:outline-none focus:border-gold transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-mist/50 hover:text-mist transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-400 text-sm bg-red-900/20 border border-red-800/30 rounded px-3 py-2">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gold hover:bg-gold-light text-ink font-semibold rounded text-sm tracking-wide transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Back to portfolio link */}
        <p className="text-center mt-6">
          <a href="/" className="text-mist/50 hover:text-mist text-xs transition-colors">
            ← Back to Portfolio
          </a>
        </p>
      </div>
    </div>
  );
}

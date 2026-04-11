/**
 * Admin Layout
 * ------------
 * The shared shell for all admin dashboard pages.
 *
 * Contains:
 *   - Sidebar with navigation links (Desktop)
 *   - Top bar with page title and logout button
 *   - <Outlet /> — the active admin page renders here (React Router)
 *
 * This component also handles the "protected route" logic:
 * if the user is not logged in, it redirects to /admin/login.
 */

import { useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import {
  FiMessageSquare,
  FiFolderPlus,
  FiAward,
  FiLogOut,
  FiGrid,
} from 'react-icons/fi';

// Sidebar navigation items
const navItems = [
  { label: 'Overview',  to: '/admin/dashboard', icon: FiGrid          },
  { label: 'Contacts',  to: '/admin/contacts',  icon: FiMessageSquare },
  { label: 'Projects',  to: '/admin/projects',  icon: FiFolderPlus    },
  { label: 'Skills',    to: '/admin/skills',    icon: FiAward         },
];

export default function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { accessToken, checking } = useSelector((state) => state.auth);

  // If not authenticated and not still checking, redirect to login
  useEffect(() => {
    if (!checking && !accessToken) {
      navigate('/admin/login', { replace: true });
    }
  }, [accessToken, checking, navigate]);

  // Show nothing while checking initial auth (avoids flash of login page)
  if (checking || !accessToken) return null;

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-paper flex">

      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className="w-56 bg-ink border-r border-ink-border flex flex-col shrink-0 hidden md:flex">
        {/* Brand */}
        <div className="px-6 py-6 border-b border-ink-border">
          <a href="/" className="font-serif text-xl text-white">
            Tushar<span className="text-gold">.</span>
          </a>
          <p className="text-mist/50 text-xs mt-1">Admin Panel</p>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gold/10 text-gold'
                    : 'text-mist hover:bg-ink-light hover:text-white'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-ink-border">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium text-mist hover:text-red-400 hover:bg-red-900/10 transition-colors w-full"
          >
            <FiLogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main content area ──────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar (mobile + desktop header) */}
        <header className="bg-white border-b border-paper-border px-6 py-4 flex items-center justify-between">
          {/* Mobile brand */}
          <a href="/" className="font-serif text-lg text-charcoal md:hidden">
            Tushar<span className="text-gold">.</span>
          </a>
          <span className="text-sm text-slate hidden md:block">
            Welcome back, admin
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-slate hover:text-red-500 transition-colors"
          >
            <FiLogOut size={15} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </header>

        {/* Mobile nav pills */}
        <nav className="md:hidden flex overflow-x-auto gap-2 px-4 py-3 bg-white border-b border-paper-border">
          {navItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'bg-navy text-white' : 'bg-paper text-slate border border-paper-border'
                }`
              }
            >
              <Icon size={12} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

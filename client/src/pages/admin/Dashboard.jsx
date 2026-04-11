/**
 * Admin Dashboard — Overview Page
 * --------------------------------
 * The home page of the admin panel.
 * Shows a quick summary of:
 *   - Total contacts received
 *   - Unread messages
 *   - Total projects
 *   - Total skills
 *
 * Think of it as a bird's-eye view before diving into specific tabs.
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FiMessageSquare, FiFolderPlus, FiAward, FiMail } from 'react-icons/fi';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ contacts: 0, unread: 0, projects: 0, skills: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch summary counts in parallel
    const fetchStats = async () => {
      try {
        const [contacts, projects, skills] = await Promise.all([
          api.get('/admin/contacts'),
          api.get('/admin/projects'),
          api.get('/admin/skills'),
        ]);

        setStats({
          contacts: contacts.data.length,
          unread: contacts.data.filter((c) => !c.read).length,
          projects: projects.data.length,
          skills: skills.data.length,
        });
      } catch (err) {
        console.error('Failed to load stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      label: 'Total Messages',
      value: stats.contacts,
      icon: FiMessageSquare,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      to: '/admin/contacts',
    },
    {
      label: 'Unread Messages',
      value: stats.unread,
      icon: FiMail,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      to: '/admin/contacts?unread=true',
    },
    {
      label: 'Projects',
      value: stats.projects,
      icon: FiFolderPlus,
      color: 'text-navy',
      bg: 'bg-navy/5',
      to: '/admin/projects',
    },
    {
      label: 'Skills',
      value: stats.skills,
      icon: FiAward,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      to: '/admin/skills',
    },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl text-charcoal mb-1">Dashboard</h1>
      <p className="text-slate text-sm mb-8">Overview of your portfolio content.</p>

      {loading ? (
        <div className="text-slate text-sm">Loading stats...</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(({ label, value, icon: Icon, color, bg, to }) => (
            <Link
              key={label}
              to={to}
              className="card p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className={`w-11 h-11 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
                <Icon className={color} size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-charcoal">{value}</p>
                <p className="text-xs text-slate mt-0.5">{label}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Quick access */}
      <div className="mt-10">
        <h2 className="font-semibold text-charcoal mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/contacts" className="px-4 py-2 bg-navy text-white rounded text-sm font-medium hover:bg-ink transition-colors">
            View Messages
          </Link>
          <Link to="/admin/projects" className="px-4 py-2 border border-navy text-navy rounded text-sm font-medium hover:bg-navy hover:text-white transition-colors">
            Manage Projects
          </Link>
          <Link to="/admin/skills" className="px-4 py-2 border border-paper-border text-slate rounded text-sm font-medium hover:border-navy hover:text-navy transition-colors">
            Manage Skills
          </Link>
        </div>
      </div>
    </div>
  );
}

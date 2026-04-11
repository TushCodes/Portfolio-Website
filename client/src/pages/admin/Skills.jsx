/**
 * Admin Skills Page
 * -----------------
 * Full CRUD for portfolio skills.
 *
 *   CREATE — Add new skill with name, proficiency level, and category
 *   READ   — Lists all skills grouped by category
 *   UPDATE — Edit skill details
 *   DELETE — Delete skill with confirmation
 *
 * Each skill: name, level (0-100%), category (Frontend/Backend/DevOps/Other).
 */

import { useEffect, useState, useCallback } from 'react';
import api from '../../utils/api';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const CATEGORIES = ['Frontend', 'Backend', 'DevOps', 'Other'];

const emptyForm = { name: '', level: 80, category: 'Frontend', order: 0 };

// Badge colour per category
const categoryStyle = {
  Frontend: 'bg-blue-50 text-blue-700',
  Backend:  'bg-green-50 text-green-700',
  DevOps:   'bg-amber-50 text-amber-700',
  Other:    'bg-slate-50 text-slate-600',
};

export default function AdminSkills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchSkills = useCallback(async () => {
    try {
      const res = await api.get('/admin/skills');
      setSkills(res.data);
    } catch {
      showToast('error', 'Failed to load skills');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSkills(); }, [fetchSkills]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setShowForm(true);
  };

  const openEdit = (skill) => {
    setEditingId(skill._id);
    setForm({
      name: skill.name,
      level: skill.level,
      category: skill.category,
      order: skill.order || 0,
    });
    setFormError('');
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    const payload = { ...form, level: Number(form.level), order: Number(form.order) };

    try {
      if (editingId) {
        const res = await api.put(`/admin/skills/${editingId}`, payload);
        setSkills((prev) => prev.map((s) => (s._id === editingId ? res.data : s)));
        showToast('success', 'Skill updated');
      } else {
        const res = await api.post('/admin/skills', payload);
        setSkills((prev) => [...prev, res.data]);
        showToast('success', 'Skill added');
      }
      setShowForm(false);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save skill');
    } finally {
      setFormLoading(false);
    }
  };

  const deleteSkill = async (id) => {
    try {
      await api.delete(`/admin/skills/${id}`);
      setSkills((prev) => prev.filter((s) => s._id !== id));
      setConfirmDelete(null);
      showToast('success', 'Skill deleted');
    } catch {
      showToast('error', 'Failed to delete skill');
    }
  };

  return (
    <div className="relative">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded shadow-lg text-sm font-medium ${
          toast.type === 'success'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {toast.type === 'success' ? <FiCheckCircle size={15} /> : <FiAlertCircle size={15} />}
          {toast.message}
        </div>
      )}

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl text-charcoal">Skills</h1>
          <p className="text-slate text-sm mt-0.5">{skills.length} skills</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded text-sm font-medium hover:bg-ink transition-colors"
        >
          <FiPlus size={15} />
          Add Skill
        </button>
      </div>

      {loading ? (
        <p className="text-slate text-sm">Loading...</p>
      ) : skills.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate">No skills yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {skills.map((skill) => (
            <div key={skill._id} className="card p-4">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-semibold text-charcoal text-sm">{skill.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block font-medium ${categoryStyle[skill.category] || categoryStyle.Other}`}>
                    {skill.category}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => openEdit(skill)}
                    className="w-7 h-7 border border-paper-border rounded flex items-center justify-center text-slate hover:text-navy hover:border-navy transition-colors"
                    title="Edit"
                  >
                    <FiEdit2 size={12} />
                  </button>
                  <button
                    onClick={() => setConfirmDelete(skill._id)}
                    className="w-7 h-7 border border-paper-border rounded flex items-center justify-center text-slate hover:text-red-500 hover:border-red-300 transition-colors"
                    title="Delete"
                  >
                    <FiTrash2 size={12} />
                  </button>
                </div>
              </div>
              {/* Level bar */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-paper-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <span className="text-xs text-slate font-medium">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-charcoal">
                {editingId ? 'Edit Skill' : 'Add Skill'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-slate hover:text-charcoal">
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-slate font-medium mb-1.5 uppercase tracking-wide">
                  Skill Name *
                </label>
                <input
                  name="name" value={form.name} onChange={handleChange} required
                  placeholder="e.g. React.js"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs text-slate font-medium mb-1.5 uppercase tracking-wide">
                  Category *
                </label>
                <select
                  name="category" value={form.category} onChange={handleChange}
                  className="input-field"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate font-medium mb-1.5 uppercase tracking-wide">
                  Proficiency Level: {form.level}%
                </label>
                <input
                  type="range" name="level" value={form.level} onChange={handleChange}
                  min="1" max="100"
                  className="w-full accent-gold"
                />
              </div>

              <div>
                <label className="block text-xs text-slate font-medium mb-1.5 uppercase tracking-wide">
                  Display Order
                </label>
                <input
                  type="number" name="order" value={form.order} onChange={handleChange}
                  min="0"
                  className="input-field"
                />
              </div>

              {formError && (
                <p className="text-red-600 text-sm">{formError}</p>
              )}

              <div className="flex gap-3 justify-end pt-1">
                <button
                  type="button" onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-paper-border rounded text-sm text-slate"
                >
                  Cancel
                </button>
                <button
                  type="submit" disabled={formLoading}
                  className="px-5 py-2 bg-navy text-white rounded text-sm font-medium hover:bg-ink transition-colors disabled:opacity-60"
                >
                  {formLoading ? 'Saving...' : editingId ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-semibold text-charcoal mb-3">Delete Skill</h3>
            <p className="text-slate text-sm mb-6">
              Are you sure you want to delete this skill?
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 border border-paper-border rounded text-sm text-slate">
                Cancel
              </button>
              <button onClick={() => deleteSkill(confirmDelete)} className="px-4 py-2 bg-red-600 text-white rounded text-sm font-medium">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

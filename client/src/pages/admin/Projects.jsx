/**
 * Admin Projects Page
 * -------------------
 * Full CRUD interface for portfolio projects.
 *
 *   CREATE — "Add Project" button opens a form modal
 *   READ   — Lists all projects in a table
 *   UPDATE — Edit button opens the same form pre-filled
 *   DELETE — Delete button with confirmation modal
 *
 * Each project has: title, description, tags (comma-separated), GitHub URL,
 * live URL, featured flag, and display order.
 */

import { useEffect, useState, useCallback } from 'react';
import api from '../../utils/api';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheckCircle, FiAlertCircle, FiStar } from 'react-icons/fi';

// Empty form state (used for "Add" mode)
const emptyForm = {
  title: '', description: '', tags: '', githubUrl: '', liveUrl: '',
  featured: false, order: 0,
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);    // null = adding, set = editing
  const [form, setForm] = useState(emptyForm);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchProjects = useCallback(async () => {
    try {
      const res = await api.get('/admin/projects');
      setProjects(res.data);
    } catch {
      showToast('error', 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setShowForm(true);
  };

  const openEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title,
      description: project.description,
      tags: project.tags.join(', '),
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      featured: project.featured || false,
      order: project.order || 0,
    });
    setFormError('');
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    // Convert comma-separated tags string into an array
    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      order: Number(form.order),
    };

    try {
      if (editingId) {
        const res = await api.put(`/admin/projects/${editingId}`, payload);
        setProjects((prev) => prev.map((p) => (p._id === editingId ? res.data : p)));
        showToast('success', 'Project updated');
      } else {
        const res = await api.post('/admin/projects', payload);
        setProjects((prev) => [res.data, ...prev]);
        showToast('success', 'Project created');
      }
      setShowForm(false);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save project');
    } finally {
      setFormLoading(false);
    }
  };

  const deleteProject = async (id) => {
    try {
      await api.delete(`/admin/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      setConfirmDelete(null);
      showToast('success', 'Project deleted');
    } catch {
      showToast('error', 'Failed to delete project');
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
          <h1 className="font-serif text-2xl text-charcoal">Projects</h1>
          <p className="text-slate text-sm mt-0.5">{projects.length} projects</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded text-sm font-medium hover:bg-ink transition-colors"
        >
          <FiPlus size={15} />
          Add Project
        </button>
      </div>

      {loading ? (
        <p className="text-slate text-sm">Loading...</p>
      ) : projects.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate">No projects yet. Add your first one!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <div key={project._id} className="card p-4 flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-charcoal text-sm truncate">{project.title}</h3>
                  {project.featured && (
                    <FiStar className="text-gold shrink-0" size={13} title="Featured" />
                  )}
                </div>
                <p className="text-slate text-xs line-clamp-2 mb-2">{project.description}</p>
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-paper border border-paper-border rounded-full text-slate">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => openEdit(project)}
                  className="w-8 h-8 border border-paper-border rounded flex items-center justify-center text-slate hover:text-navy hover:border-navy transition-colors"
                  title="Edit"
                >
                  <FiEdit2 size={13} />
                </button>
                <button
                  onClick={() => setConfirmDelete(project._id)}
                  className="w-8 h-8 border border-paper-border rounded flex items-center justify-center text-slate hover:text-red-500 hover:border-red-300 transition-colors"
                  title="Delete"
                >
                  <FiTrash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center px-4 py-8 overflow-y-auto">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-charcoal">
                {editingId ? 'Edit Project' : 'Add Project'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-slate hover:text-charcoal">
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Field label="Title *">
                <input
                  name="title" value={form.title} onChange={handleChange} required
                  placeholder="Project name"
                  className="input-field"
                />
              </Field>

              <Field label="Description *">
                <textarea
                  name="description" value={form.description} onChange={handleChange} required
                  rows={3} placeholder="Brief description..."
                  className="input-field resize-none"
                />
              </Field>

              <Field label="Tags (comma-separated)">
                <input
                  name="tags" value={form.tags} onChange={handleChange}
                  placeholder="React, Node.js, MongoDB"
                  className="input-field"
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="GitHub URL">
                  <input
                    name="githubUrl" value={form.githubUrl} onChange={handleChange}
                    placeholder="https://github.com/..."
                    className="input-field"
                  />
                </Field>
                <Field label="Live URL">
                  <input
                    name="liveUrl" value={form.liveUrl} onChange={handleChange}
                    placeholder="https://..."
                    className="input-field"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Display Order">
                  <input
                    type="number" name="order" value={form.order} onChange={handleChange}
                    min="0" className="input-field"
                  />
                </Field>
                <div className="flex items-center gap-2 pt-7">
                  <input
                    type="checkbox" id="featured" name="featured"
                    checked={form.featured} onChange={handleChange}
                    className="rounded border-paper-border"
                  />
                  <label htmlFor="featured" className="text-sm text-charcoal cursor-pointer">
                    Featured project
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-red-600 text-sm">{formError}</p>
              )}

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button" onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-paper-border rounded text-sm text-slate hover:text-charcoal transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit" disabled={formLoading}
                  className="px-5 py-2 bg-navy text-white rounded text-sm font-medium hover:bg-ink transition-colors disabled:opacity-60"
                >
                  {formLoading ? 'Saving...' : editingId ? 'Update' : 'Create'}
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
            <h3 className="font-semibold text-charcoal mb-3">Delete Project</h3>
            <p className="text-slate text-sm mb-6">
              Are you sure you want to delete this project? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 border border-paper-border rounded text-sm text-slate">
                Cancel
              </button>
              <button onClick={() => deleteProject(confirmDelete)} className="px-4 py-2 bg-red-600 text-white rounded text-sm font-medium hover:bg-red-700 transition-colors">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Small helper component for form fields (keeps the form clean)
function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs text-slate font-medium mb-1.5 uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}

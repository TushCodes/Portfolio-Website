/**
 * Admin Contacts Page
 * -------------------
 * Displays all contact form submissions with full CRUD support:
 *
 *   READ    — Lists all messages, shows unread count badge
 *   VIEW    — Click a message to expand it and read the full content
 *   UPDATE  — Mark as read / unread, add admin notes
 *   DELETE  — Permanently remove a message
 *
 * This is the main "inbox" for messages sent via the portfolio contact form.
 */

import { useEffect, useState, useCallback } from 'react';
import api from '../../utils/api';
import {
  FiMail, FiTrash2, FiEye, FiEyeOff, FiX, FiChevronDown,
  FiCheckCircle, FiAlertCircle,
} from 'react-icons/fi';

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);    // Currently expanded message
  const [notes, setNotes] = useState('');             // Admin notes for selected message
  const [saving, setSaving] = useState(false);        // True while saving notes
  const [toast, setToast] = useState(null);           // { type: 'success'|'error', message }
  const [confirmDelete, setConfirmDelete] = useState(null); // ID to confirm delete

  // Show a temporary status message (auto-hides after 3 seconds)
  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  // Load all contacts from the API
  const fetchContacts = useCallback(async () => {
    try {
      const res = await api.get('/admin/contacts');
      setContacts(res.data);
    } catch {
      showToast('error', 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // Open a message — the API also auto-marks it as read
  const openMessage = async (contact) => {
    setSelected(contact);
    setNotes(contact.notes || '');

    // If unread, update local state to mark as read immediately (optimistic UI)
    if (!contact.read) {
      setContacts((prev) =>
        prev.map((c) => (c._id === contact._id ? { ...c, read: true } : c))
      );
    }
  };

  // Save admin notes for the selected message
  const saveNotes = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await api.put(`/admin/contacts/${selected._id}`, { notes });
      setSelected(res.data);
      setContacts((prev) =>
        prev.map((c) => (c._id === res.data._id ? res.data : c))
      );
      showToast('success', 'Notes saved');
    } catch {
      showToast('error', 'Failed to save notes');
    } finally {
      setSaving(false);
    }
  };

  // Toggle read / unread status
  const toggleRead = async (contact) => {
    try {
      const res = await api.put(`/admin/contacts/${contact._id}`, { read: !contact.read });
      setContacts((prev) =>
        prev.map((c) => (c._id === res.data._id ? res.data : c))
      );
      if (selected?._id === contact._id) setSelected(res.data);
      showToast('success', res.data.read ? 'Marked as read' : 'Marked as unread');
    } catch {
      showToast('error', 'Failed to update message');
    }
  };

  // Delete a message
  const deleteContact = async (id) => {
    try {
      await api.delete(`/admin/contacts/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      if (selected?._id === id) setSelected(null);
      setConfirmDelete(null);
      showToast('success', 'Message deleted');
    } catch {
      showToast('error', 'Failed to delete message');
    }
  };

  const unreadCount = contacts.filter((c) => !c.read).length;

  return (
    <div className="relative">
      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded shadow-lg text-sm font-medium ${
            toast.type === 'success'
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          {toast.type === 'success' ? <FiCheckCircle size={15} /> : <FiAlertCircle size={15} />}
          {toast.message}
        </div>
      )}

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl text-charcoal">Messages</h1>
          <p className="text-slate text-sm mt-0.5">
            {contacts.length} total
            {unreadCount > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full font-medium">
                {unreadCount} unread
              </span>
            )}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="text-slate text-sm">Loading messages...</div>
      ) : contacts.length === 0 ? (
        <div className="card p-12 text-center">
          <FiMail className="mx-auto text-slate/30 mb-3" size={40} />
          <p className="text-slate">No messages yet.</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-5 gap-5">

          {/* Message list */}
          <div className="lg:col-span-2 space-y-2">
            {contacts.map((contact) => (
              <div
                key={contact._id}
                onClick={() => openMessage(contact)}
                className={`card p-4 cursor-pointer transition-all ${
                  selected?._id === contact._id ? 'border-navy' : ''
                } ${!contact.read ? 'border-l-2 border-l-gold' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${contact.read ? 'text-charcoal' : 'text-navy'}`}>
                      {contact.name}
                    </p>
                    <p className="text-xs text-slate truncate">{contact.subject}</p>
                    <p className="text-xs text-slate/60 mt-1">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {!contact.read && (
                    <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-1" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Message detail */}
          <div className="lg:col-span-3">
            {!selected ? (
              <div className="card p-10 text-center h-full flex items-center justify-center">
                <div>
                  <FiChevronDown className="mx-auto text-slate/30 mb-2" size={28} />
                  <p className="text-slate text-sm">Select a message to read</p>
                </div>
              </div>
            ) : (
              <div className="card p-6 space-y-5">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-charcoal">{selected.subject}</h2>
                    <p className="text-sm text-slate mt-0.5">
                      From <span className="text-charcoal font-medium">{selected.name}</span>
                      {' '}·{' '}
                      <a href={`mailto:${selected.email}`} className="text-navy hover:underline">
                        {selected.email}
                      </a>
                    </p>
                    <p className="text-xs text-slate/60 mt-1">
                      {new Date(selected.createdAt).toLocaleString()}
                    </p>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => toggleRead(selected)}
                      title={selected.read ? 'Mark unread' : 'Mark read'}
                      className="w-8 h-8 border border-paper-border rounded flex items-center justify-center text-slate hover:text-navy hover:border-navy transition-colors"
                    >
                      {selected.read ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                    </button>
                    <button
                      onClick={() => setConfirmDelete(selected._id)}
                      title="Delete"
                      className="w-8 h-8 border border-paper-border rounded flex items-center justify-center text-slate hover:text-red-500 hover:border-red-300 transition-colors"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Message body */}
                <div className="bg-paper rounded p-4 border border-paper-border">
                  <p className="text-charcoal text-sm leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>

                {/* Admin notes */}
                <div>
                  <label className="block text-xs text-slate font-medium mb-2 uppercase tracking-wide">
                    Private Notes (only you can see this)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="Add a note about this message..."
                    className="w-full border border-paper-border rounded px-3 py-2.5 text-charcoal text-sm focus:outline-none focus:border-navy transition-colors resize-none"
                  />
                  <button
                    onClick={saveNotes}
                    disabled={saving}
                    className="mt-2 px-4 py-2 bg-navy text-white rounded text-xs font-medium hover:bg-ink transition-colors disabled:opacity-60"
                  >
                    {saving ? 'Saving...' : 'Save Notes'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-semibold text-charcoal">Delete Message</h3>
              <button onClick={() => setConfirmDelete(null)} className="text-slate hover:text-charcoal">
                <FiX size={18} />
              </button>
            </div>
            <p className="text-slate text-sm mb-6">
              Are you sure you want to permanently delete this message? This cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 border border-paper-border rounded text-sm text-slate hover:text-charcoal transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteContact(confirmDelete)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

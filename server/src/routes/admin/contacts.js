/**
 * Admin Contacts Route
 * --------------------
 * Allows the admin to view, update, and delete contact form submissions.
 * All routes here require a valid JWT access token (via authMiddleware).
 *
 * Endpoints:
 *   GET    /api/admin/contacts         — List all contact submissions
 *   GET    /api/admin/contacts/:id     — Get a single submission
 *   PUT    /api/admin/contacts/:id     — Update a submission (e.g. mark as read, add notes)
 *   DELETE /api/admin/contacts/:id     — Delete a submission
 */

const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const Contact = require('../../models/Contact');
const csrfProtection = require('../../middleware/csrfProtection');

// Rate limiter for admin routes — generous since only one admin user exists
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { message: 'Too many requests. Please slow down.' },
});

router.use(adminLimiter);

/**
 * GET /api/admin/contacts
 * Returns all contact submissions, newest first.
 * Supports ?unread=true to filter only unread messages.
 */
router.get('/', async (req, res) => {
  try {
    const query = {};

    // Optional filter: ?unread=true to show only unread messages
    if (req.query.unread === 'true') {
      query.read = false;
    }

    const contacts = await Contact.find(query).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * GET /api/admin/contacts/:id
 * Returns a single contact submission.
 * Also automatically marks the message as read when viewed.
 */
router.get('/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid contact ID' });
  }

  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });

    // Auto-mark as read when the admin views it
    if (!contact.read) {
      contact.read = true;
      await contact.save();
    }

    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * PUT /api/admin/contacts/:id
 * Updates a contact submission.
 * Body can include: { read: true/false, notes: "..." }
 * (The admin can add personal notes to a submission)
 */
router.put('/:id', csrfProtection, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid contact ID' });
  }

  try {
    // Only allow updating specific fields — not name/email/message (those are read-only records)
    const { read, notes } = req.body;
    const updateData = {};

    if (typeof read === 'boolean') updateData.read = read;
    if (typeof notes === 'string') updateData.notes = notes.trim();

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!contact) return res.status(404).json({ message: 'Contact not found' });

    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * DELETE /api/admin/contacts/:id
 * Permanently deletes a contact submission.
 */
router.delete('/:id', csrfProtection, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid contact ID' });
  }

  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });

    res.json({ message: 'Contact deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

/**
 * Admin Skills Route
 * ------------------
 * Full CRUD for portfolio skills.
 * All routes require a valid JWT access token.
 *
 * Endpoints:
 *   GET    /api/admin/skills         — List all skills
 *   POST   /api/admin/skills         — Create a new skill
 *   PUT    /api/admin/skills/:id     — Update a skill
 *   DELETE /api/admin/skills/:id     — Delete a skill
 */

const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const Skill = require('../../models/Skill');
const csrfProtection = require('../../middleware/csrfProtection');

const VALID_CATEGORIES = ['Frontend', 'Backend', 'DevOps', 'Other'];

// Rate limiter for admin routes
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: 'Too many requests. Please slow down.' },
});

router.use(adminLimiter);

/**
 * GET /api/admin/skills
 * Returns all skills ordered by category and display order.
 */
router.get('/', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/admin/skills
 * Creates a new skill.
 * Body: { name, level (0-100), category, icon, order }
 */
router.post('/', csrfProtection, async (req, res) => {
  try {
    const { name, level, category, icon, order } = req.body;

    if (!name || level === undefined || !category) {
      return res.status(400).json({ message: 'Name, level, and category are required' });
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({ message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
    }

    const skill = new Skill({
      name: name.trim(),
      level: Number(level),
      category,
      icon: icon || null,
      order: Number(order) || 0,
    });

    const saved = await skill.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * PUT /api/admin/skills/:id
 * Updates an existing skill.
 */
router.put('/:id', csrfProtection, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid skill ID' });
  }

  try {
    const { name, level, category, icon, order } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name.trim();
    if (level !== undefined) updateData.level = Number(level);
    if (category !== undefined) {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({ message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
      }
      updateData.category = category;
    }
    if (icon !== undefined) updateData.icon = icon;
    if (order !== undefined) updateData.order = Number(order);

    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!skill) return res.status(404).json({ message: 'Skill not found' });

    res.json(skill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * DELETE /api/admin/skills/:id
 * Deletes a skill.
 */
router.delete('/:id', csrfProtection, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid skill ID' });
  }

  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });

    res.json({ message: 'Skill deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

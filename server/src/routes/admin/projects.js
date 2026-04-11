/**
 * Admin Projects Route
 * --------------------
 * Full CRUD (Create, Read, Update, Delete) for portfolio projects.
 * All routes require a valid JWT access token.
 *
 * Endpoints:
 *   GET    /api/admin/projects         — List all projects
 *   POST   /api/admin/projects         — Create a new project
 *   PUT    /api/admin/projects/:id     — Update a project
 *   DELETE /api/admin/projects/:id     — Delete a project
 */

const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const Project = require('../../models/Project');
const csrfProtection = require('../../middleware/csrfProtection');

// Rate limiter for admin routes
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: 'Too many requests. Please slow down.' },
});

router.use(adminLimiter);

/**
 * GET /api/admin/projects
 * Returns all projects (including non-featured ones).
 */
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * POST /api/admin/projects
 * Creates a new project.
 * Body: { title, description, tags, githubUrl, liveUrl, featured, image, order }
 */
router.post('/', csrfProtection, async (req, res) => {
  try {
    const { title, description, tags, githubUrl, liveUrl, featured, image, order } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const project = new Project({
      title: title.trim(),
      description: description.trim(),
      tags: Array.isArray(tags) ? tags.map((t) => t.trim()).filter(Boolean) : [],
      githubUrl: githubUrl || '#',
      liveUrl: liveUrl || '#',
      featured: Boolean(featured),
      image: image || null,
      order: Number(order) || 0,
    });

    const saved = await project.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * PUT /api/admin/projects/:id
 * Updates an existing project. Only updates the fields provided in the body.
 */
router.put('/:id', csrfProtection, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid project ID' });
  }

  try {
    const { title, description, tags, githubUrl, liveUrl, featured, image, order } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags.map((t) => t.trim()).filter(Boolean) : [];
    if (githubUrl !== undefined) updateData.githubUrl = githubUrl;
    if (liveUrl !== undefined) updateData.liveUrl = liveUrl;
    if (featured !== undefined) updateData.featured = Boolean(featured);
    if (image !== undefined) updateData.image = image;
    if (order !== undefined) updateData.order = Number(order);

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!project) return res.status(404).json({ message: 'Project not found' });

    res.json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * DELETE /api/admin/projects/:id
 * Permanently deletes a project.
 */
router.delete('/:id', csrfProtection, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid project ID' });
  }

  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

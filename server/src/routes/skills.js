const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const Skill = require('../models/Skill');
const adminAuth = require('../middleware/adminAuth');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });

router.get('/', limiter, async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1, category: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, level, category, icon, order } = req.body;
    if (!name || level === undefined || !category) {
      return res.status(400).json({ message: 'name, level, and category are required' });
    }
    if (typeof level !== 'number' || level < 0 || level > 100) {
      return res.status(400).json({ message: 'level must be a number between 0 and 100' });
    }
    const skill = new Skill({ name, level, category, icon, order });
    const saved = await skill.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

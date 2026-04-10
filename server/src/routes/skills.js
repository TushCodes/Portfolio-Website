const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const Skill = require('../models/Skill');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });

router.get('/', limiter, async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1, category: 1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const saved = await skill.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

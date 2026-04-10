const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

function isValidEmail(email) {
  const atIdx = email.indexOf('@');
  if (atIdx < 1 || atIdx !== email.lastIndexOf('@')) return false;
  const domain = email.slice(atIdx + 1);
  const dotIdx = domain.lastIndexOf('.');
  return dotIdx > 0 && dotIdx < domain.length - 1;
}

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }
    const contact = new Contact({ name, email, subject, message });
    await contact.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

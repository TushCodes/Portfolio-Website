/**
 * Admin Model
 * -----------
 * Represents the single admin user who can log into the dashboard.
 * The password is stored as a bcrypt hash — never as plain text.
 *
 * Fields:
 *   - username : The login name (must be unique)
 *   - passwordHash : bcrypt hash of the admin's password
 */

const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Admin', adminSchema);

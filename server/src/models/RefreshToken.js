/**
 * RefreshToken Model
 * ------------------
 * Stores issued refresh tokens in the database.
 * This allows us to:
 *   1. Verify that a refresh token was actually issued by us
 *   2. Invalidate (revoke) tokens on logout
 *
 * Fields:
 *   - token     : The refresh token string (hashed for storage security)
 *   - adminId   : Which admin user this token belongs to
 *   - expiresAt : When this token expires — MongoDB TTL index auto-deletes it
 */

const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true,
  },
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    // MongoDB will automatically delete the document once expiresAt has passed
    index: { expires: 0 },
  },
});

module.exports = mongoose.model('RefreshToken', refreshTokenSchema);

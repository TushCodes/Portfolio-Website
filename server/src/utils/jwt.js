/**
 * JWT Utility
 * -----------
 * Central place to create and verify JSON Web Tokens.
 *
 * We use TWO types of tokens:
 *
 *  1. ACCESS TOKEN  — short-lived (15 minutes).
 *     Sent with every API request in the Authorization header.
 *     If stolen, it expires quickly.
 *
 *  2. REFRESH TOKEN — long-lived (7 days).
 *     Used ONLY to request a new access token when it expires.
 *     Stored as an httpOnly cookie (JS can't read it — safer against XSS).
 *
 * Environment variables required:
 *   JWT_ACCESS_SECRET  — secret key for signing access tokens
 *   JWT_REFRESH_SECRET — secret key for signing refresh tokens
 */

const jwt = require('jsonwebtoken');

/**
 * Creates a short-lived access token (15 minutes).
 * @param {string} adminId - The MongoDB _id of the admin user
 * @returns {string} Signed JWT access token
 */
function generateAccessToken(adminId) {
  return jwt.sign(
    { sub: adminId, type: 'access' },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: '15m' }
  );
}

/**
 * Creates a long-lived refresh token (7 days).
 * @param {string} adminId - The MongoDB _id of the admin user
 * @returns {string} Signed JWT refresh token
 */
function generateRefreshToken(adminId) {
  return jwt.sign(
    { sub: adminId, type: 'refresh' },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
}

/**
 * Verifies an access token and returns its decoded payload.
 * Throws an error if the token is invalid or expired.
 * @param {string} token - The JWT access token to verify
 * @returns {object} Decoded token payload { sub, type, iat, exp }
 */
function verifyAccessToken(token) {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}

/**
 * Verifies a refresh token and returns its decoded payload.
 * Throws an error if the token is invalid or expired.
 * @param {string} token - The JWT refresh token to verify
 * @returns {object} Decoded token payload { sub, type, iat, exp }
 */
function verifyRefreshToken(token) {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};

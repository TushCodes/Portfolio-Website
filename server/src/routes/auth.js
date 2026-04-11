/**
 * Auth Routes
 * -----------
 * Handles admin authentication: login, token refresh, and logout.
 *
 * Endpoints:
 *   POST /api/auth/login    — Validate credentials, return access token + set refresh cookie
 *   POST /api/auth/refresh  — Exchange refresh cookie for a new access token
 *   POST /api/auth/logout   — Revoke refresh token and clear the cookie
 *   POST /api/auth/setup    — One-time setup to create the first admin account
 */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const Admin = require('../models/Admin');
const RefreshToken = require('../models/RefreshToken');
const csrfProtection = require('../middleware/csrfProtection');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../utils/jwt');

// How long the refresh token cookie lasts (matches JWT expiry of 7 days)
const REFRESH_TOKEN_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

// ── Rate limiters ────────────────────────────────────────────────────────────

// Strict limiter for login — prevents brute-force password attacks
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Moderate limiter for refresh — normal usage is up to once per 15min per access token
const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: 'Too many refresh requests. Please try again shortly.' },
});

// General limiter for other auth endpoints
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20,
  message: { message: 'Too many requests. Please try again later.' },
});

/**
 * Helper: set the refresh token as a secure httpOnly cookie.
 * httpOnly means JavaScript cannot read this cookie — protection against XSS attacks.
 */
function setRefreshCookie(res, token) {
  res.cookie('refreshToken', token, {
    httpOnly: true,                                       // JS cannot read this
    secure: process.env.NODE_ENV === 'production',        // HTTPS only in production
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // CSRF protection
    maxAge: REFRESH_TOKEN_COOKIE_MAX_AGE,
    path: '/',
  });
}

/**
 * POST /api/auth/login
 * Body: { username, password }
 * Response: { accessToken, admin: { id, username } }
 *
 * Verifies credentials, issues an access token (in JSON body) and
 * a refresh token (as an httpOnly cookie).
 */
router.post('/login', loginLimiter, csrfProtection, async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Find the admin by username (case-insensitive because we store lowercase)
    const admin = await Admin.findOne({ username: username.toLowerCase().trim() });
    if (!admin) {
      // Use a generic message to avoid revealing whether the username exists
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Compare the provided password against the stored bcrypt hash
    const isValid = await bcrypt.compare(password, admin.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate both tokens
    const accessToken = generateAccessToken(admin._id.toString());
    const refreshToken = generateRefreshToken(admin._id.toString());

    // Save the refresh token in the database so we can revoke it on logout
    await RefreshToken.create({
      token: refreshToken,
      adminId: admin._id,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_COOKIE_MAX_AGE),
    });

    // Send refresh token as a secure httpOnly cookie
    setRefreshCookie(res, refreshToken);

    // Send access token in the response body (stored in memory by the client)
    res.json({
      accessToken,
      admin: { id: admin._id, username: admin.username },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

/**
 * POST /api/auth/refresh
 * Cookie: refreshToken
 * Response: { accessToken }
 *
 * The client calls this when the access token expires.
 * We read the httpOnly cookie, validate it, and issue a new access token.
 */
router.post('/refresh', refreshLimiter, csrfProtection, async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;

    if (!token) {
      return res.status(401).json({ message: 'Refresh token not found' });
    }

    // Verify the JWT signature and expiry
    let decoded;
    try {
      decoded = verifyRefreshToken(token);
    } catch {
      return res.status(401).json({ message: 'Invalid or expired refresh token' });
    }

    // Check that this token exists in our database (not already revoked)
    const storedToken = await RefreshToken.findOne({ token });
    if (!storedToken) {
      return res.status(401).json({ message: 'Refresh token has been revoked' });
    }

    // Issue a new access token
    const newAccessToken = generateAccessToken(decoded.sub);

    res.json({ accessToken: newAccessToken });
  } catch (err) {
    console.error('Refresh error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

/**
 * POST /api/auth/logout
 * Cookie: refreshToken
 * Response: { message }
 *
 * Removes the refresh token from the database and clears the cookie.
 * The access token will expire naturally after 15 minutes.
 */
router.post('/logout', authLimiter, csrfProtection, async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;

    if (token) {
      // Delete from database to revoke it
      await RefreshToken.deleteOne({ token });
    }

    // Clear the cookie
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      path: '/',
    });

    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    console.error('Logout error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

/**
 * POST /api/auth/setup
 * Body: { username, password, setupKey }
 *
 * ONE-TIME USE: Creates the initial admin account.
 * Protected by a ADMIN_SETUP_KEY environment variable.
 * Once an admin exists, this returns an error to prevent creating more admins.
 *
 * To use: set ADMIN_SETUP_KEY in your .env, then POST to this endpoint once.
 * After that, you can remove the ADMIN_SETUP_KEY from your .env.
 */
router.post('/setup', authLimiter, csrfProtection, async (req, res) => {
  try {
    const { username, password, setupKey } = req.body;

    // Verify the setup key to prevent unauthorized account creation
    if (!process.env.ADMIN_SETUP_KEY || setupKey !== process.env.ADMIN_SETUP_KEY) {
      return res.status(403).json({ message: 'Invalid setup key' });
    }

    // Only allow one admin account
    const existingAdmin = await Admin.findOne();
    if (existingAdmin) {
      return res.status(409).json({ message: 'Admin account already exists' });
    }

    if (!username || !password || password.length < 8) {
      return res.status(400).json({ message: 'Username and password (min 8 chars) are required' });
    }

    // Hash the password with bcrypt (cost factor 12 = good security/performance balance)
    const passwordHash = await bcrypt.hash(password, 12);

    const admin = await Admin.create({ username: username.toLowerCase().trim(), passwordHash });

    res.status(201).json({ message: 'Admin account created', username: admin.username });
  } catch (err) {
    console.error('Setup error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;

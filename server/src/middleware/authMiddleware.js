/**
 * Auth Middleware
 * --------------
 * Protects routes that only the admin can access.
 *
 * How it works:
 *   1. Reads the "Authorization" header from the request
 *   2. Extracts the Bearer token (the access token)
 *   3. Verifies the token using the JWT_ACCESS_SECRET
 *   4. If valid, attaches the admin's ID to req.adminId and calls next()
 *   5. If invalid or missing, responds with 401 Unauthorized
 *
 * Usage in routes:
 *   router.get('/protected', authMiddleware, handler);
 */

const { verifyAccessToken } = require('../utils/jwt');

function authMiddleware(req, res, next) {
  // Get the Authorization header value, e.g. "Bearer eyJhbGciOi..."
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access token required' });
  }

  // Split "Bearer <token>" and take the token part
  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyAccessToken(token);

    // Attach the admin's MongoDB ID to the request for use in handlers
    req.adminId = decoded.sub;
    next();
  } catch (err) {
    // Token is expired or tampered with
    return res.status(401).json({ message: 'Invalid or expired access token' });
  }
}

module.exports = authMiddleware;

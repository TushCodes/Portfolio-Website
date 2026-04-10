/**
 * Simple API key authentication middleware for admin POST endpoints.
 * The ADMIN_API_KEY must be set in environment variables.
 */
function adminAuth(req, res, next) {
  const apiKey = req.headers['x-api-key'];
  const expectedKey = process.env.ADMIN_API_KEY;

  if (!expectedKey) {
    // If no key is configured, block access to protect the endpoint
    return res.status(503).json({ message: 'Admin access is not configured' });
  }

  if (!apiKey || apiKey !== expectedKey) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  next();
}

module.exports = adminAuth;

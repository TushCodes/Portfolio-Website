/**
 * CSRF Protection Middleware
 * --------------------------
 * Protects against Cross-Site Request Forgery (CSRF) attacks.
 *
 * How it works:
 *   CSRF attacks trick a logged-in user's browser into making unintended requests.
 *   Browsers automatically include cookies on every request to a domain —
 *   including requests initiated by malicious third-party sites.
 *
 * Our defence — the "Custom Header" method:
 *   Regular HTML forms and CSRF attack pages CANNOT send custom HTTP headers
 *   due to browser security restrictions (Same-Origin Policy).
 *   So we require a custom header `X-Requested-With: XMLHttpRequest` on all
 *   state-changing requests. Only our own JavaScript code can set this header.
 *
 * This middleware is applied to all non-GET requests on cookie-sensitive routes
 * (auth endpoints and admin endpoints).
 *
 * Note: The frontend API utility (api.js) already includes this header on all requests.
 */

function csrfProtection(req, res, next) {
  // GET requests are safe (they don't change state)
  if (req.method === 'GET') {
    return next();
  }

  const requestedWith = req.headers['x-requested-with'];

  if (requestedWith !== 'XMLHttpRequest') {
    return res.status(403).json({ message: 'Forbidden: invalid request origin' });
  }

  next();
}

module.exports = csrfProtection;

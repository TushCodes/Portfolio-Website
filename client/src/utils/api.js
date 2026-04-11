/**
 * API Utility — Axios Instance with Automatic Token Refresh
 * ----------------------------------------------------------
 * This file creates a pre-configured axios instance used for ALL API calls.
 *
 * Key features:
 *  1. Automatically adds the Authorization header with the access token.
 *  2. When a 401 (Unauthorized) error is returned, it tries to refresh the
 *     access token silently using the refresh token (stored in httpOnly cookie).
 *  3. If refresh fails (e.g. user logged out on another device), it clears
 *     the auth state and redirects to the login page.
 *
 * How tokens work in this app:
 *  - Access token: stored in Redux memory (not localStorage — safer).
 *    Lives for 15 minutes. Sent in Authorization header.
 *  - Refresh token: stored as httpOnly cookie (set by the server).
 *    Lives for 7 days. Used only to get new access tokens.
 */

import axios from 'axios';
import store from '../store';
import { setAccessToken, logout } from '../store/slices/authSlice';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ── Main API instance used for ALL requests ──────────────────────────────────
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Important: allows cookies (refresh token) to be sent
  headers: {
    // Required for CSRF protection — the server checks this header on state-changing requests.
    // Regular HTML forms and third-party sites cannot set custom headers, so this proves
    // the request comes from our own JavaScript code.
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// ── Request interceptor: attach access token to every request ─────────────
api.interceptors.request.use((config) => {
  const accessToken = store.getState().auth.accessToken;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Track whether a refresh is already in progress (to avoid multiple refresh calls)
let isRefreshing = false;
// Queue of requests that arrived while refresh was in progress
let failedQueue = [];

/**
 * Processes the queued requests after a refresh attempt.
 * @param {Error|null} error - If null, retry the requests; otherwise reject them.
 * @param {string|null} newToken - The new access token.
 */
function processQueue(error, newToken = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(newToken);
    }
  });
  failedQueue = [];
}

// ── Response interceptor: handle 401 by refreshing the token ──────────────
api.interceptors.response.use(
  (response) => response, // Success — pass through unchanged

  async (error) => {
    const originalRequest = error.config;

    // Only try to refresh if:
    // - We got a 401 (unauthorized)
    // - This isn't already a retry (avoid infinite loop)
    // - This isn't the refresh endpoint itself
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/refresh')
    ) {
      if (isRefreshing) {
        // Another refresh is in progress — queue this request to retry once done
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((newToken) => {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Try to get a new access token using the refresh token cookie
        const res = await axios.post(
          `${API_URL}/auth/refresh`,
          {},
          {
            withCredentials: true,
            headers: { 'X-Requested-With': 'XMLHttpRequest' },
          }
        );

        const newToken = res.data.accessToken;

        // Save the new access token in Redux
        store.dispatch(setAccessToken(newToken));

        // Retry all queued requests with the new token
        processQueue(null, newToken);

        // Retry the original request
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed — user must log in again
        processQueue(refreshError, null);
        store.dispatch(logout());
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;

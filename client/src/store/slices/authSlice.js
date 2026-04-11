/**
 * Auth Redux Slice
 * ----------------
 * Manages the admin's authentication state in the app.
 *
 * State:
 *   - accessToken : The JWT access token (kept in memory, NOT localStorage).
 *                   Stored in memory only so it's cleared on page refresh —
 *                   the refresh token cookie will re-issue it automatically.
 *   - admin       : Basic info about the logged-in admin { id, username }
 *   - loading     : True while a login request is in progress
 *   - error       : Error message if login failed
 *
 * Actions:
 *   - login(credentials) : Async thunk — POST to /api/auth/login
 *   - logout()           : Async thunk — POST to /api/auth/logout, clears state
 *   - setAccessToken()   : Used by the API interceptor after a token refresh
 *   - checkAuth()        : Async thunk — tries to refresh on page load to restore session
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Login action — sends username + password, gets access token back.
 * The refresh token is automatically stored in a cookie by the server.
 */
export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `${API_URL}/auth/login`,
        { username, password },
        {
          withCredentials: true,
          headers: { 'X-Requested-With': 'XMLHttpRequest' },
        }
      );
      return res.data; // { accessToken, admin: { id, username } }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed');
    }
  }
);

/**
 * Logout action — revokes the refresh token and clears state.
 */
export const logout = createAsyncThunk('auth/logout', async () => {
  try {
    await axios.post(
      `${API_URL}/auth/logout`,
      {},
      {
        withCredentials: true,
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      }
    );
  } catch {
    // Even if the server call fails, we clear the local state
  }
});

/**
 * Check auth on app load — tries to get a new access token using the refresh cookie.
 * If the cookie is valid, the user stays logged in after a page refresh.
 * If not, this fails silently and the user sees the login page.
 */
export const checkAuth = createAsyncThunk('auth/checkAuth', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.post(
      `${API_URL}/auth/refresh`,
      {},
      {
        withCredentials: true,
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      }
    );
    return res.data.accessToken;
  } catch {
    return rejectWithValue('No active session');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    accessToken: null,
    admin: null,
    loading: false,
    checking: true,  // true on first load while we check for existing session
    error: null,
  },
  reducers: {
    /**
     * Used by the API interceptor to update the access token after a silent refresh.
     */
    setAccessToken(state, action) {
      state.accessToken = action.payload;
    },
  },
  extraReducers: (builder) => {
    // ── Login ───────────────────────────────────────────────────────────────
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.accessToken = action.payload.accessToken;
        state.admin = action.payload.admin;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // ── Logout ──────────────────────────────────────────────────────────────
    builder.addCase(logout.fulfilled, (state) => {
      state.accessToken = null;
      state.admin = null;
    });

    // ── Check auth on page load ──────────────────────────────────────────────
    builder
      .addCase(checkAuth.pending, (state) => {
        state.checking = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.accessToken = action.payload;
        state.checking = false;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.accessToken = null;
        state.checking = false;
      });
  },
});

export const { setAccessToken } = authSlice.actions;
export default authSlice.reducer;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define the shape of authentication state
export interface AuthState {
  isAuthenticated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  user: {
    id: number;
    email: string;
  } | null;
  loading: boolean;
  error: string | null;
}

// Initial state - when app starts, user is not logged in
const initialState: AuthState = {
  isAuthenticated: false,
  accessToken: null,
  refreshToken: null,
  user: null,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Action when login request starts
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    // Action when login succeeds - payload contains tokens and user info
    loginSuccess: (
      state,
      action: PayloadAction<{
        accessToken: string;
        refreshToken: string;
        user: { id: number; email: string };
      }>
    ) => {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.user = action.payload.user;
      state.loading = false;
      state.error = null;
    },

    // Action when login fails
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = false;
      state.loading = false;
      state.error = action.payload;
      state.accessToken = null;
      state.refreshToken = null;
    },

    // Action to log out user
    logout: (state) => {
      state.isAuthenticated = false;
      state.accessToken = null;
      state.refreshToken = null;
      state.user = null;
      state.error = null;
    },
  },
});

// Export actions so components can use them
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;

// Export reducer to add to store
export default authSlice.reducer;

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const TOKEN_STORAGE_KEY = "tracks_auth_token";

/**
 * Reads any previously saved JWT token from device storage on app startup.
 */
export const hydrateAuth = createAsyncThunk("auth/hydrateAuth", async () => {
  const token = await AsyncStorage.getItem(TOKEN_STORAGE_KEY);
  return token || null;
});

/**
 * Saves the JWT token to device storage and updates Redux auth state.
 */
export const persistSession = createAsyncThunk(
  "auth/persistSession",
  async ({ token, user = null }) => {
    await AsyncStorage.setItem(TOKEN_STORAGE_KEY, token);
    return { token, user };
  }
);

/**
 * Removes the JWT token from device storage and resets Redux auth state.
 */
export const clearSession = createAsyncThunk("auth/clearSession", async () => {
  await AsyncStorage.removeItem(TOKEN_STORAGE_KEY);
});

const initialState = {
  token: null,
  user: null,
  isHydrated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    clearCredentials: (state) => {
      state.token = null;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateAuth.fulfilled, (state, action) => {
        state.token = action.payload;
        state.isHydrated = true;
      })
      .addCase(hydrateAuth.rejected, (state) => {
        state.token = null;
        state.isHydrated = true;
      })
      .addCase(persistSession.fulfilled, (state, action) => {
        state.token = action.payload.token;
        if (action.payload.user) {
          state.user = action.payload.user;
        }
      })
      .addCase(clearSession.fulfilled, (state) => {
        state.token = null;
        state.user = null;
      });
  },
});

export const { setUser, clearCredentials } = authSlice.actions;

export const selectAuthToken = (state) => state.auth.token;
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsSignedIn = (state) => Boolean(state.auth.token);
export const selectIsAuthHydrated = (state) => state.auth.isHydrated;

export default authSlice.reducer;

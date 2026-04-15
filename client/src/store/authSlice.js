import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser } from "../services/api";

const AUTH_STORAGE_KEY = "task_manager_auth";

function getAuthFromStorage() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveAuthToStorage(auth) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
}

function clearAuthFromStorage() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

function normalizeAuthResponse(response, fallbackMessage) {
  const auth = {
    token: response?.token,
    user: response?.user || null,
  };

  if (!auth.token) {
    throw new Error(fallbackMessage);
  }

  return auth;
}

export const login = createAsyncThunk(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await loginUser(payload);
      return normalizeAuthResponse(
        response,
        "Login response did not include an auth token.",
      );
    } catch (error) {
      return rejectWithValue(error.message || "Login failed.");
    }
  },
);

export const register = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await registerUser(payload);
      return normalizeAuthResponse(
        response,
        "Registration response did not include an auth token.",
      );
    } catch (error) {
      return rejectWithValue(error.message || "Registration failed.");
    }
  },
);

const persistedAuth = getAuthFromStorage();

const initialState = {
  token: persistedAuth?.token || null,
  user: persistedAuth?.user || null,
  loading: false,
  error: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.loading = false;
      state.error = "";
      clearAuthFromStorage();
    },
    clearAuthError(state) {
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = "";
        saveAuthToStorage(action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed.";
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.error = "";
        saveAuthToStorage(action.payload);
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed.";
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;

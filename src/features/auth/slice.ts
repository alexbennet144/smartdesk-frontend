/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { jwtDecode } from 'jwt-decode';

interface AuthState {
  accessToken: string | null;
  idToken: string | null;
  expiresAt: number | null;
  user: any | null;
}

const initialState: AuthState = {
  accessToken: null,
  idToken: null,
  expiresAt: null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<Partial<AuthState>>) {
      Object.assign(state, action.payload);
      console.log(action.payload);
      if (state.idToken) {
        state.user = jwtDecode(state.idToken);
        console.log(state.user);
      }
    },
    clearAuth(state) {
      Object.assign(state, initialState);
      localStorage.removeItem("refresh_token");
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;

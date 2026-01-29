import axios from "axios";
import { store } from "../app/store";
import { refreshAccessToken } from "../features/auth/services/refreshToken";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

httpClient.interceptors.request.use(async (config) => {
  const state = store.getState().auth;

  // Refresh if near expiry
  if (state.expiresAt && Date.now() > state.expiresAt - 5000) {
    await refreshAccessToken();
  }

  const token = store.getState().auth.accessToken;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default httpClient;

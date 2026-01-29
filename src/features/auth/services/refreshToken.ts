/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from "axios";
import { store } from "../../../app/store";
import { setAuth, clearAuth } from "../slice";

const DOMAIN = import.meta.env.VITE_COGNITO_DOMAIN;
const CLIENT_ID = import.meta.env.VITE_COGNITO_CLIENT_ID;

export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = localStorage.getItem("refresh_token");

  if (!refreshToken) return null;

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: CLIENT_ID,
    refresh_token: refreshToken,
  });

  try {
    const res = await axios.post(
      `https://${DOMAIN}/oauth2/token`,
      body.toString(),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    const { access_token, id_token, expires_in } = res.data;

    store.dispatch(
      setAuth({
        accessToken: access_token,
        idToken: id_token,
        expiresAt: Date.now() + expires_in * 1000,
      })
    );

    return access_token;
  } catch (err) {
    store.dispatch(clearAuth());
    return null;
  }
}

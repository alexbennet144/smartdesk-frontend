import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAppDispatch } from "../../../app/hooks";
import { setAuth } from "../slice";

const DOMAIN = import.meta.env.VITE_COGNITO_DOMAIN;
const CLIENT_ID = import.meta.env.VITE_COGNITO_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_COGNITO_REDIRECT_URI;

export default function CallbackPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    async function exchangeCode() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");

      if (!code) return navigate("/login");

      const verifier = sessionStorage.getItem("pkce_verifier");
      if (!verifier) return navigate("/login");

      try {
        const tokenUrl = `https://${DOMAIN}/oauth2/token`;

        const body = new URLSearchParams({
          grant_type: "authorization_code",
          client_id: CLIENT_ID,
          redirect_uri: REDIRECT_URI,
          code,
          code_verifier: verifier,
        });

        const res = await axios.post(tokenUrl, body.toString(), {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        const { access_token, id_token, refresh_token, expires_in } = res.data;

        localStorage.setItem("refresh_token", refresh_token);

        dispatch(
          setAuth({
            accessToken: access_token,
            idToken: id_token,
            expiresAt: Date.now() + expires_in * 1000,
          })
        );

        sessionStorage.removeItem("pkce_verifier");

        navigate("/");
      } catch (err) {
        console.error("Auth error", err);
        navigate("/login");
      }
    }

    exchangeCode();
  }, []);

  return <div>Completing login...</div>;
}

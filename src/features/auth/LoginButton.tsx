import React from 'react';
import { generateCodeVerifier, generateCodeChallenge } from './utils/pkce';

const DOMAIN = import.meta.env.VITE_COGNITO_DOMAIN;
const CLIENT_ID = import.meta.env.VITE_COGNITO_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_COGNITO_REDIRECT_URI;
const SCOPES = import.meta.env.VITE_COGNITO_SCOPES;

export default function LoginButton() {
  async function login() {
    const verifier = await generateCodeVerifier();
    const challenge = await generateCodeChallenge(verifier);
    console.log('env', import.meta.env);
    console.log(DOMAIN);
    console.log('DOMAIN');
    console.log('CLIENT_ID');
    console.log(CLIENT_ID);

    sessionStorage.setItem("pkce_verifier", verifier);

    const url = new URL(`https://${DOMAIN}/oauth2/authorize`);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("client_id", CLIENT_ID);
    url.searchParams.set("redirect_uri", REDIRECT_URI);
    url.searchParams.set("scope", SCOPES);
    url.searchParams.set("code_challenge", challenge);
    url.searchParams.set("code_challenge_method", "S256");

    window.location.assign(url.toString());
  }

  return <button onClick={login}>Login</button>;
}

import { clearAuth } from './slice';
import { store } from '../../app/store';

const CLIENT_ID = import.meta.env.VITE_COGNITO_CLIENT_ID as string;
const DOMAIN = import.meta.env.VITE_COGNITO_DOMAIN as string;
const LOGOUT_URI = import.meta.env.VITE_COGNITO_LOGOUT_URI as string;

export function logout() {
  store.dispatch(clearAuth());
  localStorage.removeItem('refresh_token');
  const url = new URL(`https://${DOMAIN}/logout`);
  url.searchParams.set('client_id', CLIENT_ID);
  url.searchParams.set('logout_uri', LOGOUT_URI);
  window.location.assign(url.toString());
}

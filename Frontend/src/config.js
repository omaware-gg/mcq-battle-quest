// Centralized runtime config for local/dev/prod.
// CRA only exposes env vars prefixed with REACT_APP_.
const trimTrailingSlash = (value) => value.replace(/\/+$/, '');

export const API_BASE_URL = trimTrailingSlash(
  process.env.REACT_APP_API_URL || 'http://localhost:5000'
);

export const SOCKET_URL = trimTrailingSlash(
  process.env.REACT_APP_SOCKET_URL || API_BASE_URL
);


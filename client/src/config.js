// Single place where the API address is read. Set it in client/.env
// (see client/.env.example).
export const API_BASE_URL = import.meta.env.VITE_APP_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    "VITE_APP_BASE_URL is not set. Copy client/.env.example to client/.env and restart the dev server."
  );
}

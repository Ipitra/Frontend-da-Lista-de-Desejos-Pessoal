import axios from 'axios'

/**
 * Base URL for the Personal Wishlist API backend.
 * Read from Vite's environment variables so it can be configured per
 * environment without touching the source code (see .env.example).
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

if (!API_BASE_URL) {
  // Fails loudly during development rather than silently hitting a
  // relative URL that will never resolve to the backend.
  console.warn(
    '[useAxios] VITE_API_BASE_URL is not set. Copy .env.example to .env ' +
      'and point it at your running Personal Wishlist API backend.',
  )
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Composable exposing the shared, pre-configured Axios instance used by
 * every view/component that talks to the wishlist backend.
 */
export function useAxios() {
  return { apiClient }
}

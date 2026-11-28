const SERVER_URL = import.meta.env.VITE_API_URL;

export const API_BASE_URL = `${SERVER_URL}/api/v1`;

export const SERVER_BASE_URL = SERVER_URL;

// Default export for existing imports
export default API_BASE_URL;
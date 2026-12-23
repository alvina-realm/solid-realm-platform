export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    REGISTRATION: '/auth/registration',
  },
  ASSETS: {
    BASE: '/assets',
    MINE: '/assets/mine',
    UPLOAD_URL: '/assets/upload-url',
    BY_ID: (id: string) => `/assets/${id}`,
    PUBLISH: (id: string) => `/assets/${id}/publish`,
    UNPUBLISH: (id: string) => `/assets/${id}/unpublish`,
  },
} as const;

export const TOKEN_STORAGE_KEY = 'access_token';

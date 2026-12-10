import axios, { AxiosError } from 'axios';
import {
  API_ENDPOINTS,
  TOKEN_STORAGE_KEY,
} from '@/lib/constants/api.constants';

const ROUTES_WITHOUT_AUTO_LOGOUT: readonly string[] = [
  API_ENDPOINTS.AUTH.LOGIN,
  API_ENDPOINTS.AUTH.REGISTER,
  API_ENDPOINTS.AUTH.ME,
];

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 5000,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const shouldLogout =
      error.response?.status === 401 &&
      !ROUTES_WITHOUT_AUTO_LOGOUT.includes(error.config?.url ?? '');

    if (shouldLogout) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);

export default apiClient;

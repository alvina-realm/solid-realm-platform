import axios, { AxiosError } from 'axios';
import { API_ENDPOINTS } from '@/lib/constants/api.constants';

const PUBLIC_AUTH_ROUTES: readonly string[] = [
  API_ENDPOINTS.AUTH.LOGIN,
  API_ENDPOINTS.AUTH.REGISTER,
];

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 5000,
});

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

instance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const isPublicAuthRoute = PUBLIC_AUTH_ROUTES.includes(
      error.config?.url ?? '',
    );

    if (error.response?.status === 401 && !isPublicAuthRoute) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export default instance;

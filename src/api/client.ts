// ============================================================
// api/client.ts
// Equivalente ao cliente HTTP centralizado
// Funciona como o filtro JWT do Spring Security:
//   - Adiciona o token em TODA requisição automaticamente
//   - Trata erros globais (equivalente ao @ControllerAdvice)
//   - Redireciona para login se 401
// ============================================================

import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { ErrorResponse } from '../types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de REQUEST — injeta o token JWT (igual ao filtro do Spring)
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de RESPONSE — tratamento global de erros
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ErrorResponse>) => {
    if (error.response?.status === 401) {
      // Token expirado ou ausente — limpa sessão e força novo login
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================================
// api/auth.api.ts
// Camada de acesso — equivalente ao Repository do Spring
// Mapeia 100% os endpoints de autenticação
// ============================================================

import { apiClient } from './client';
import type { LoginRequest, LoginResponse } from '../types';

export const authApi = {
  /**
   * POST /auth/login
   * Retorna um objeto com o token JWT no campo 'token'
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },
};

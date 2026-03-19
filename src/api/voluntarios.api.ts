// ============================================================
// api/voluntarios.api.ts
// Mapeia 100% dos endpoints de voluntários
// ============================================================

import { apiClient } from './client';
import type {
  Voluntario,
  CreateVoluntarioRequest,
  UpdateVoluntarioRequest,
} from '../types';

export const voluntariosApi = {
  /** GET /crescer-aprender/voluntarios */
  listar: async (): Promise<Voluntario[]> => {
    const response = await apiClient.get<Voluntario[]>('/crescer-aprender/voluntarios');
    return response.data;
  },

  /** GET /crescer-aprender/voluntarios/:id */
  buscarPorId: async (id: number): Promise<Voluntario> => {
    const response = await apiClient.get<Voluntario>(`/crescer-aprender/voluntarios/${id}`);
    return response.data;
  },

  /** POST /crescer-aprender/voluntarios — requer role COORDENADOR */
  criar: async (data: CreateVoluntarioRequest): Promise<Voluntario> => {
    const response = await apiClient.post<Voluntario>('/crescer-aprender/voluntarios', data);
    return response.data;
  },

  /** PUT /crescer-aprender/voluntarios/:id */
  atualizar: async (id: number, data: UpdateVoluntarioRequest): Promise<Voluntario> => {
    const response = await apiClient.put<Voluntario>(`/crescer-aprender/voluntarios/${id}`, data);
    return response.data;
  },

  /** DELETE /crescer-aprender/voluntarios/:id — requer COORDENADOR; falha se escalado */
  remover: async (id: number): Promise<void> => {
    await apiClient.delete(`/crescer-aprender/voluntarios/${id}`);
  },
};

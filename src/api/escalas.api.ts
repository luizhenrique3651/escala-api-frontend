// ============================================================
// api/escalas.api.ts
// Mapeia 100% dos endpoints de escalas
// ============================================================

import { apiClient } from './client';
import type {
  Escala,
  CreateEscalaRequest,
  UpdateEscalaRequest,
  BuscarEscalaParams,
} from '../types';

export const escalasApi = {
  /** GET /crescer-aprender/escala */
  listar: async (): Promise<Escala[]> => {
    const response = await apiClient.get<Escala[]>('/crescer-aprender/escala');
    return response.data;
  },

  /** GET /crescer-aprender/escala/byId/:id */
  buscarPorId: async (id: number): Promise<Escala> => {
    const response = await apiClient.get<Escala>(`/crescer-aprender/escala/byId/${id}`);
    return response.data;
  },

  /** GET /crescer-aprender/escala/byDate/:data (formato: yyyy-MM-dd) */
  buscarPorData: async (data: string): Promise<Escala> => {
    const response = await apiClient.get<Escala>(`/crescer-aprender/escala/byDate/${data}`);
    return response.data;
  },

  /**
   * GET /crescer-aprender/escala/buscar-por-mes-ano-voluntario
   * Query params: mes, ano, idVoluntario
   */
  buscarPorMesAnoVoluntario: async (params: BuscarEscalaParams): Promise<Escala[]> => {
    const response = await apiClient.get<Escala[]>(
      '/crescer-aprender/escala/buscar-por-mes-ano-voluntario',
      { params }
    );
    return response.data;
  },

  /** POST /crescer-aprender/escala — gera escala automática; requer COORDENADOR */
  gerar: async (data: CreateEscalaRequest): Promise<Escala[]> => {
    const response = await apiClient.post<Escala[]>('/crescer-aprender/escala', data);
    return response.data;
  },

  /** PUT /crescer-aprender/escala/:id — edição manual; requer COORDENADOR */
  atualizar: async (id: number, data: UpdateEscalaRequest): Promise<Escala> => {
    const response = await apiClient.put<Escala>(`/crescer-aprender/escala/${id}`, data);
    return response.data;
  },

  /** DELETE /crescer-aprender/escala/:id — requer COORDENADOR */
  remover: async (id: number): Promise<void> => {
    await apiClient.delete(`/crescer-aprender/escala/${id}`);
  },
};

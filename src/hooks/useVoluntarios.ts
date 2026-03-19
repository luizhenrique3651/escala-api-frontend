// ============================================================
// hooks/useVoluntarios.ts
// Equivalente ao VoluntarioService do Spring
// Encapsula lógica de negócio + estado de loading/error
// Componentes chamam o hook, nunca a API diretamente
// ============================================================

import { useState, useCallback } from 'react';
import { voluntariosApi } from '../api/voluntarios.api';
import type { Voluntario, CreateVoluntarioRequest, UpdateVoluntarioRequest } from '../types';
import { extractErrorMessage } from '../utils/error';

interface UseVoluntariosReturn {
  voluntarios: Voluntario[];
  isLoading: boolean;
  error: string | null;
  listar: () => Promise<void>;
  buscarPorId: (id: number) => Promise<Voluntario | null>;
  criar: (data: CreateVoluntarioRequest) => Promise<Voluntario | null>;
  atualizar: (id: number, data: UpdateVoluntarioRequest) => Promise<Voluntario | null>;
  remover: (id: number) => Promise<boolean>;
  clearError: () => void;
}

export function useVoluntarios(): UseVoluntariosReturn {
  const [voluntarios, setVoluntarios] = useState<Voluntario[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const listar = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await voluntariosApi.listar();
      setVoluntarios(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const buscarPorId = useCallback(async (id: number): Promise<Voluntario | null> => {
    setIsLoading(true);
    setError(null);
    try {
      return await voluntariosApi.buscarPorId(id);
    } catch (err) {
      setError(extractErrorMessage(err));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const criar = useCallback(async (data: CreateVoluntarioRequest): Promise<Voluntario | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const created = await voluntariosApi.criar(data);
      setVoluntarios((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setError(extractErrorMessage(err));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const atualizar = useCallback(
    async (id: number, data: UpdateVoluntarioRequest): Promise<Voluntario | null> => {
      setIsLoading(true);
      setError(null);
      try {
        const updated = await voluntariosApi.atualizar(id, data);
        setVoluntarios((prev) => prev.map((v) => (v.id === id ? updated : v)));
        return updated;
      } catch (err) {
        setError(extractErrorMessage(err));
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const remover = useCallback(async (id: number): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await voluntariosApi.remover(id);
      setVoluntarios((prev) => prev.filter((v) => v.id !== id));
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { voluntarios, isLoading, error, listar, buscarPorId, criar, atualizar, remover, clearError };
}

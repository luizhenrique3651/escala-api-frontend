// ============================================================
// hooks/useEscalas.ts
// Equivalente ao EscalaService do Spring
// ============================================================

import { useState, useCallback } from 'react';
import { escalasApi } from '../api/escalas.api';
import type { Escala, CreateEscalaRequest, UpdateEscalaRequest, BuscarEscalaParams } from '../types';
import { extractErrorMessage } from '../utils/error';

interface UseEscalasReturn {
  escalas: Escala[];
  escalaAtual: Escala | null;
  isLoading: boolean;
  error: string | null;
  listar: () => Promise<void>;
  buscarPorId: (id: number) => Promise<void>;
  buscarPorData: (data: string) => Promise<void>;
  buscarPorMesAnoVoluntario: (params: BuscarEscalaParams) => Promise<void>;
  gerar: (data: CreateEscalaRequest) => Promise<boolean>;
  atualizar: (id: number, data: UpdateEscalaRequest) => Promise<boolean>;
  remover: (id: number) => Promise<boolean>;
  clearError: () => void;
}

export function useEscalas(): UseEscalasReturn {
  const [escalas, setEscalas] = useState<Escala[]>([]);
  const [escalaAtual, setEscalaAtual] = useState<Escala | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const listar = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await escalasApi.listar();
      setEscalas(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const buscarPorId = useCallback(async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await escalasApi.buscarPorId(id);
      setEscalaAtual(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const buscarPorData = useCallback(async (data: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const escala = await escalasApi.buscarPorData(data);
      setEscalaAtual(escala);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const buscarPorMesAnoVoluntario = useCallback(async (params: BuscarEscalaParams) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await escalasApi.buscarPorMesAnoVoluntario(params);
      setEscalas(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const gerar = useCallback(async (data: CreateEscalaRequest): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const created = await escalasApi.gerar(data);
      setEscalas((prev) => [...prev, ...created]);
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const atualizar = useCallback(async (id: number, data: UpdateEscalaRequest): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      const updated = await escalasApi.atualizar(id, data);
      setEscalas((prev) => prev.map((e) => (e.id === id ? updated : e)));
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const remover = useCallback(async (id: number): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      await escalasApi.remover(id);
      setEscalas((prev) => prev.filter((e) => e.id !== id));
      return true;
    } catch (err) {
      setError(extractErrorMessage(err));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    escalas, escalaAtual, isLoading, error,
    listar, buscarPorId, buscarPorData, buscarPorMesAnoVoluntario,
    gerar, atualizar, remover, clearError,
  };
}

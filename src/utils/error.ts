// ============================================================
// utils/error.ts
// Equivalente ao @ControllerAdvice — extrai mensagens de erro
// de qualquer formato que o backend retorne
// ============================================================

import { AxiosError } from 'axios';
import type { ErrorResponse } from '../types';

export function extractErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ErrorResponse | undefined;
    if (data?.message) return data.message;
    if (error.response?.status === 401) return 'Sessão expirada. Faça login novamente.';
    if (error.response?.status === 403) return 'Você não tem permissão para esta ação.';
    if (error.response?.status === 404) return 'Recurso não encontrado.';
    if (error.response?.status === 409) return data?.message ?? 'Conflito: recurso já existe.';
    if (error.message === 'Network Error') return 'Erro de conexão. Verifique se o servidor está ativo.';
  }
  if (error instanceof Error) return error.message;
  return 'Ocorreu um erro inesperado.';
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

export const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

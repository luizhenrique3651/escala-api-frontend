// ============================================================
// types/index.ts
// Equivalente aos DTOs do Spring Boot
// Cada interface mapeia um Request ou Response do backend
// ============================================================

// --- Auth ---

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
}

export interface AuthUser {
  token: string;
}

// --- Voluntário ---

export interface Voluntario {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  role: VoluntarioRole;
  datasDisponiveis: string[]; // formato: "yyyy-MM-dd"
}

export type VoluntarioRole = 'COORDENADOR' | 'VOLUNTARIO';

export interface CreateVoluntarioRequest {
  nome: string;
  email: string;
  telefone: string;
  password: string;
  role: VoluntarioRole;
  datasDisponiveis?: string[];
}

export interface UpdateVoluntarioRequest {
  nome?: string;
  email?: string;
  telefone?: string;
  password?: string;
  datasDisponiveis?: string[];
}

// --- Escala ---

export interface Escala {
  id: number;
  data: string; // "yyyy-MM-dd"
  mes: number;
  ano: number;
  voluntarios: Voluntario[];
}

export interface CreateEscalaRequest {
  mes: number;
  ano: number;
  datas: string[]; // lista de datas "yyyy-MM-dd"
}

export interface UpdateEscalaRequest {
  data?: string;
  voluntariosIds?: number[];
}

export interface BuscarEscalaParams {
  mes: number;
  ano: number;
  idVoluntario: number;
}

// --- API Error ---

export interface ErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}

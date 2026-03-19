// ============================================================
// pages/Login/LoginPage.tsx
// Equivalente ao Controller de autenticação do Spring
// Usa useAuth() para chamar a lógica de login (via hook → api)
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Alert } from '../../components/ui';
import { extractErrorMessage } from '../../utils/error';

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Preencha email e senha.');
      return;
    }

    try {
      await login({ email, senha: password });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900
      flex items-center justify-center p-4">

      <div className="w-full max-w-sm">
        {/* Logo card */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl
            bg-emerald-500 shadow-lg shadow-emerald-900/40 mb-4">
            <span className="text-2xl font-bold text-white">CA</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Crescer &amp; Aprender</h1>
          <p className="text-slate-400 text-sm mt-1">Sistema de Gestão de Escalas</p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Entrar na plataforma</h2>

          {error && (
            <div className="mb-4">
              <Alert variant="error" message={error} onClose={() => setError(null)} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="admin@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />

            <Input
              label="Senha"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <Button
              type="submit"
              className="w-full justify-center mt-2"
              isLoading={isLoading}
              size="lg"
            >
              Entrar
            </Button>
          </form>

          <p className="mt-6 text-xs text-center text-slate-400">
            Acesso restrito à coordenação do projeto
          </p>
        </div>
      </div>
    </div>
  );
}

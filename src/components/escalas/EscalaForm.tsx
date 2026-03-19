// ============================================================
// components/escalas/EscalaForm.tsx
// Formulário para gerar nova escala mensal
// ============================================================

import React, { useState } from 'react';
import type { CreateEscalaRequest } from '../../types';
import { Button, Input, Select, Alert } from '../ui';
import { MESES } from '../../utils/error';

interface EscalaFormProps {
  onSubmit: (data: CreateEscalaRequest) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
  error: string | null;
}

const currentYear = new Date().getFullYear();
const yearOptions = [currentYear - 1, currentYear, currentYear + 1].map((y) => ({
  value: y,
  label: String(y),
}));

const monthOptions = MESES.map((m, i) => ({ value: i + 1, label: m }));

export function EscalaForm({ onSubmit, onCancel, isLoading, error }: EscalaFormProps) {
  const [mes,    setMes]    = useState(new Date().getMonth() + 1);
  const [ano,    setAno]    = useState(currentYear);
  const [datasStr, setDatasStr] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const datas = datasStr
      .split(',')
      .map((d) => d.trim())
      .filter(Boolean);

    await onSubmit({ mes, ano, datas });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert variant="error" message={error} />}

      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Mês"
          value={mes}
          onChange={(e) => setMes(Number(e.target.value))}
          options={monthOptions}
        />
        <Select
          label="Ano"
          value={ano}
          onChange={(e) => setAno(Number(e.target.value))}
          options={yearOptions}
        />
      </div>

      <Input
        label="Datas das aulas (sábados)"
        value={datasStr}
        onChange={(e) => setDatasStr(e.target.value)}
        placeholder="2025-08-02, 2025-08-09, 2025-08-16"
        helperText="Formato: yyyy-MM-dd, separadas por vírgula. Deixe vazio para gerar automático."
      />

      <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 text-sm text-blue-800">
        A escala será gerada automaticamente respeitando a disponibilidade dos voluntários.
        Mínimo: 4 voluntários por data. Máximo: 8.
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isLoading}>
          Gerar escala
        </Button>
      </div>
    </form>
  );
}

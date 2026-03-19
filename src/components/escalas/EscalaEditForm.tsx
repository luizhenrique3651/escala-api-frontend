// ============================================================
// components/escalas/EscalaEditForm.tsx
// Formulário para edição manual de uma escala existente
// Permite trocar a data e os voluntários da escala
// ============================================================

import React, { useState } from 'react';
import type { Escala, UpdateEscalaRequest, Voluntario } from '../../types';
import { Button, Input, Alert } from '../ui';

interface EscalaEditFormProps {
  escala: Escala;
  todosVoluntarios: Voluntario[];
  onSubmit: (data: UpdateEscalaRequest) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
  error: string | null;
}

export function EscalaEditForm({
  escala, todosVoluntarios, onSubmit, onCancel, isLoading, error,
}: EscalaEditFormProps) {
  const [data,       setData]       = useState(escala.data);
  const [selecionados, setSelecionados] = useState<Set<number>>(
    new Set(escala.voluntarios.map((v) => v.id))
  );

  function toggleVoluntario(id: number) {
    setSelecionados((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit({ data, voluntariosIds: Array.from(selecionados) });
  }

  const count = selecionados.size;
  const countColor = count < 4 ? 'text-red-600' : count > 8 ? 'text-yellow-600' : 'text-emerald-600';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert variant="error" message={error} />}

      <Input
        label="Data da aula"
        type="date"
        value={data}
        onChange={(e) => setData(e.target.value)}
        required
      />

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-700">Voluntários</label>
          <span className={`text-sm font-semibold ${countColor}`}>
            {count} selecionado{count !== 1 ? 's' : ''} (mín. 4 / máx. 8)
          </span>
        </div>
        <div className="border border-slate-200 rounded-lg overflow-hidden max-h-64 overflow-y-auto">
          {todosVoluntarios.map((v) => (
            <label
              key={v.id}
              className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-100 last:border-0"
            >
              <input
                type="checkbox"
                checked={selecionados.has(v.id)}
                onChange={() => toggleVoluntario(v.id)}
                className="h-4 w-4 text-emerald-600 rounded"
              />
              <span className="text-sm text-slate-800">{v.nome}</span>
              <span className="text-xs text-slate-400 ml-auto">{v.email}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" isLoading={isLoading}>Salvar alterações</Button>
      </div>
    </form>
  );
}

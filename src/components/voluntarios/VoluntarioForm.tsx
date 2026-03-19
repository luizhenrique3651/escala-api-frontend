// ============================================================
// components/voluntarios/VoluntarioForm.tsx
// Formulário controlado para criar/editar voluntário
// ============================================================

import React, { useState } from 'react';
import type { Voluntario, CreateVoluntarioRequest, UpdateVoluntarioRequest } from '../../types';
import { Button, Input, Select, Alert } from '../ui';

interface VoluntarioFormProps {
  voluntario?: Voluntario;           // se fornecido → modo edição
  onSubmit: (data: CreateVoluntarioRequest | UpdateVoluntarioRequest) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
  error: string | null;
}

export function VoluntarioForm({ voluntario, onSubmit, onCancel, isLoading, error }: VoluntarioFormProps) {
  const isEditing = Boolean(voluntario);

  const [nome,     setNome]     = useState(voluntario?.nome ?? '');
  const [email,    setEmail]    = useState(voluntario?.email ?? '');
  const [telefone, setTelefone] = useState(voluntario?.telefone ?? '');
  const [password, setPassword] = useState('');
  const [role,     setRole]     = useState<'COORDENADOR' | 'VOLUNTARIO'>(voluntario?.role ?? 'VOLUNTARIO');
  const [datasStr, setDatasStr] = useState(voluntario?.datasDisponiveis?.join(', ') ?? '');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const datasDisponiveis = datasStr
      ? datasStr.split(',').map((d) => d.trim()).filter(Boolean)
      : [];

    if (isEditing) {
      const payload: UpdateVoluntarioRequest = {
        nome, email, telefone, datasDisponiveis,
        ...(password ? { password } : {}),
      };
      await onSubmit(payload);
    } else {
      const payload: CreateVoluntarioRequest = {
        nome, email, telefone, password, role, datasDisponiveis,
      };
      await onSubmit(payload);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <Alert variant="error" message={error} />}

      <Input label="Nome completo" value={nome} onChange={(e) => setNome(e.target.value)} required />
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Input label="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

      {!isEditing && (
        <>
          <Input
            label="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Select
            label="Perfil"
            value={role}
            onChange={(e) => setRole(e.target.value as 'COORDENADOR' | 'VOLUNTARIO')}
            options={[
              { value: 'VOLUNTARIO', label: 'Voluntário' },
              { value: 'COORDENADOR', label: 'Coordenador' },
            ]}
          />
        </>
      )}

      {isEditing && (
        <Input
          label="Nova senha (opcional)"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          helperText="Deixe em branco para manter a senha atual"
        />
      )}

      <Input
        label="Datas disponíveis"
        value={datasStr}
        onChange={(e) => setDatasStr(e.target.value)}
        placeholder="2025-08-02, 2025-08-09, 2025-08-16"
        helperText="Formato: yyyy-MM-dd, separadas por vírgula"
      />

      <div className="flex gap-3 justify-end pt-2">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {isEditing ? 'Salvar alterações' : 'Criar voluntário'}
        </Button>
      </div>
    </form>
  );
}

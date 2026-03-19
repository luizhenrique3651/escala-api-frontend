// ============================================================
// pages/Voluntarios/VoluntariosPage.tsx
// Equivalente ao VoluntarioController — lista, cria, edita, remove
// ============================================================

import { useEffect, useState } from 'react';
import { useVoluntarios } from '../../hooks/useVoluntarios';
import { PageHeader } from '../../components/layout/PageHeader';
import { VoluntarioForm } from '../../components/voluntarios/VoluntarioForm';
import {
  Button, Badge, Modal, ConfirmDialog,
  LoadingSpinner, EmptyState, Alert,
} from '../../components/ui';
import type { Voluntario, CreateVoluntarioRequest, UpdateVoluntarioRequest } from '../../types';
import { formatDate } from '../../utils/error';

export default function VoluntariosPage() {
  const {
    voluntarios, isLoading, error,
    listar, criar, atualizar, remover, clearError,
  } = useVoluntarios();

  const [showCreateModal, setShowCreateModal]     = useState(false);
  const [editTarget, setEditTarget]               = useState<Voluntario | null>(null);
  const [deleteTarget, setDeleteTarget]           = useState<Voluntario | null>(null);
  const [formLoading, setFormLoading]             = useState(false);
  const [formError, setFormError]                 = useState<string | null>(null);
  const [successMsg, setSuccessMsg]               = useState<string | null>(null);

  useEffect(() => { listar(); }, [listar]);

  function showSuccess(msg: string) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  async function handleCreate(data: CreateVoluntarioRequest | UpdateVoluntarioRequest) {
    setFormLoading(true);
    setFormError(null);
    const result = await criar(data as CreateVoluntarioRequest);
    setFormLoading(false);
    if (result) {
      setShowCreateModal(false);
      showSuccess('Voluntário criado com sucesso!');
    } else {
      setFormError(error ?? 'Erro ao criar voluntário.');
    }
  }

  async function handleUpdate(data: CreateVoluntarioRequest | UpdateVoluntarioRequest) {
    if (!editTarget) return;
    setFormLoading(true);
    setFormError(null);
    const result = await atualizar(editTarget.id, data as UpdateVoluntarioRequest);
    setFormLoading(false);
    if (result) {
      setEditTarget(null);
      showSuccess('Voluntário atualizado com sucesso!');
    } else {
      setFormError(error ?? 'Erro ao atualizar.');
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setFormLoading(true);
    const ok = await remover(deleteTarget.id);
    setFormLoading(false);
    if (ok) {
      setDeleteTarget(null);
      showSuccess('Voluntário removido.');
    }
  }

  return (
    <div>
      <PageHeader
        title="Voluntários"
        subtitle={`${voluntarios.length} voluntário${voluntarios.length !== 1 ? 's' : ''} cadastrado${voluntarios.length !== 1 ? 's' : ''}`}
        action={
          <Button onClick={() => { setFormError(null); setShowCreateModal(true); }}>
            + Novo voluntário
          </Button>
        }
      />

      <div className="px-8 pb-8 space-y-4">
        {successMsg && <Alert variant="success" message={successMsg} />}
        {error && !showCreateModal && !editTarget && (
          <Alert variant="error" message={error} onClose={clearError} />
        )}

        {isLoading ? (
          <LoadingSpinner />
        ) : voluntarios.length === 0 ? (
          <EmptyState message="Nenhum voluntário cadastrado ainda." />
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left">Nome</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Telefone</th>
                  <th className="px-6 py-3 text-left">Perfil</th>
                  <th className="px-6 py-3 text-left">Disponibilidades</th>
                  <th className="px-6 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {voluntarios.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{v.nome}</td>
                    <td className="px-6 py-4 text-slate-600">{v.email}</td>
                    <td className="px-6 py-4 text-slate-600">{v.telefone || '—'}</td>
                    <td className="px-6 py-4">
                      <Badge variant={v.role === 'COORDENADOR' ? 'blue' : 'green'}>
                        {v.role === 'COORDENADOR' ? 'Coordenador' : 'Voluntário'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {v.datasDisponiveis?.length > 0
                          ? v.datasDisponiveis.slice(0, 3).map((d) => (
                              <Badge key={d} variant="slate">{formatDate(d)}</Badge>
                            ))
                          : <span className="text-slate-400 text-xs">Nenhuma</span>}
                        {v.datasDisponiveis?.length > 3 && (
                          <Badge variant="slate">+{v.datasDisponiveis.length - 3}</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => { setFormError(null); setEditTarget(v); }}
                        >
                          Editar
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50"
                          onClick={() => setDeleteTarget(v)}
                        >
                          Remover
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Modal */}
      <Modal
        isOpen={showCreateModal}
        title="Novo voluntário"
        onClose={() => setShowCreateModal(false)}
      >
        <VoluntarioForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreateModal(false)}
          isLoading={formLoading}
          error={formError}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={Boolean(editTarget)}
        title="Editar voluntário"
        onClose={() => setEditTarget(null)}
      >
        {editTarget && (
          <VoluntarioForm
            voluntario={editTarget}
            onSubmit={handleUpdate}
            onCancel={() => setEditTarget(null)}
            isLoading={formLoading}
            error={formError}
          />
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Remover voluntário"
        message={`Tem certeza que deseja remover "${deleteTarget?.nome}"? Esta ação não pode ser desfeita. Voluntários escalados não podem ser removidos.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={formLoading}
      />
    </div>
  );
}

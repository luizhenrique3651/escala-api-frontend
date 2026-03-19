// ============================================================
// pages/Escalas/EscalasPage.tsx
// Equivalente ao EscalaController
// Gerar, visualizar, editar, remover escalas
// Busca por mês/ano/voluntário
// ============================================================

import React, { useEffect, useState } from 'react';
import { useEscalas } from '../../hooks/useEscalas';
import { useVoluntarios } from '../../hooks/useVoluntarios';
import { PageHeader } from '../../components/layout/PageHeader';
import { EscalaForm } from '../../components/escalas/EscalaForm';
import { EscalaEditForm } from '../../components/escalas/EscalaEditForm';
import {
  Button, Badge, Modal, ConfirmDialog,
  LoadingSpinner, EmptyState, Alert, Select,
} from '../../components/ui';
import type { Escala, CreateEscalaRequest, UpdateEscalaRequest } from '../../types';
import { formatDate, MESES } from '../../utils/error';

export default function EscalasPage() {
  const {
    escalas, isLoading, error,
    listar, gerar, atualizar, remover, clearError,
    buscarPorMesAnoVoluntario,
  } = useEscalas();

  const { voluntarios, listar: listarVol } = useVoluntarios();

  const [showGerarModal,  setShowGerarModal]  = useState(false);
  const [editTarget,      setEditTarget]      = useState<Escala | null>(null);
  const [deleteTarget,    setDeleteTarget]    = useState<Escala | null>(null);
  const [expandedId,      setExpandedId]      = useState<number | null>(null);
  const [formLoading,     setFormLoading]     = useState(false);
  const [formError,       setFormError]       = useState<string | null>(null);
  const [successMsg,      setSuccessMsg]      = useState<string | null>(null);

  // Filtros de busca
  const [filterMes,  setFilterMes]  = useState('');
  const [filterAno,  setFilterAno]  = useState('');
  const [filterVol,  setFilterVol]  = useState('');
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
    listar();
    listarVol();
  }, [listar, listarVol]);

  function showSuccess(msg: string) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  async function handleGerar(data: CreateEscalaRequest) {
    setFormLoading(true);
    setFormError(null);
    const ok = await gerar(data);
    setFormLoading(false);
    if (ok) {
      setShowGerarModal(false);
      showSuccess('Escala gerada com sucesso!');
    } else {
      setFormError(error ?? 'Erro ao gerar escala.');
    }
  }

  async function handleUpdate(data: UpdateEscalaRequest) {
    if (!editTarget) return;
    setFormLoading(true);
    setFormError(null);
    const ok = await atualizar(editTarget.id, data);
    setFormLoading(false);
    if (ok) {
      setEditTarget(null);
      showSuccess('Escala atualizada!');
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
      showSuccess('Escala removida.');
    }
  }

  async function handleSearch() {
    if (!filterMes || !filterAno || !filterVol) return;
    setIsFiltered(true);
    await buscarPorMesAnoVoluntario({
      mes: Number(filterMes),
      ano: Number(filterAno),
      idVoluntario: Number(filterVol),
    });
  }

  function handleClearSearch() {
    setIsFiltered(false);
    setFilterMes('');
    setFilterAno('');
    setFilterVol('');
    listar();
  }

  const currentYear = new Date().getFullYear();
  const yearOptions = [
    { value: '', label: 'Ano' },
    ...[currentYear - 1, currentYear, currentYear + 1].map((y) => ({ value: y, label: String(y) })),
  ];
  const monthOptions = [
    { value: '', label: 'Mês' },
    ...MESES.map((m, i) => ({ value: i + 1, label: m })),
  ];
  const volOptions = [
    { value: '', label: 'Voluntário' },
    ...voluntarios.map((v) => ({ value: v.id, label: v.nome })),
  ];

  return (
    <div>
      <PageHeader
        title="Escalas"
        subtitle={`${escalas.length} escala${escalas.length !== 1 ? 's' : ''} ${isFiltered ? 'encontrada' : 'cadastrada'}${escalas.length !== 1 ? 's' : ''}`}
        action={
          <Button onClick={() => { setFormError(null); setShowGerarModal(true); }}>
            + Gerar escala
          </Button>
        }
      />

      <div className="px-8 pb-8 space-y-4">
        {successMsg && <Alert variant="success" message={successMsg} />}
        {error && !showGerarModal && !editTarget && (
          <Alert variant="error" message={error} onClose={clearError} />
        )}

        {/* Busca por voluntário/mês/ano */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase mb-3">
            Buscar escalas por voluntário
          </p>
          <div className="flex flex-wrap gap-3 items-end">
            <div className="w-36">
              <Select
                value={filterMes}
                onChange={(e) => setFilterMes(e.target.value)}
                options={monthOptions}
              />
            </div>
            <div className="w-28">
              <Select
                value={filterAno}
                onChange={(e) => setFilterAno(e.target.value)}
                options={yearOptions}
              />
            </div>
            <div className="w-52">
              <Select
                value={filterVol}
                onChange={(e) => setFilterVol(e.target.value)}
                options={volOptions}
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={!filterMes || !filterAno || !filterVol}
              size="sm"
            >
              Buscar
            </Button>
            {isFiltered && (
              <Button variant="ghost" size="sm" onClick={handleClearSearch}>
                Limpar
              </Button>
            )}
          </div>
        </div>

        {/* Lista */}
        {isLoading ? (
          <LoadingSpinner />
        ) : escalas.length === 0 ? (
          <EmptyState message="Nenhuma escala cadastrada." />
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left">Data</th>
                  <th className="px-6 py-3 text-left">Mês / Ano</th>
                  <th className="px-6 py-3 text-left">Voluntários</th>
                  <th className="px-6 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {escalas.map((e) => {
                  // Validação defensiva
                  if (!e || !e.id || !e.data) return null;
                  const mes = e.mes || 1;
                  const ano = e.ano || new Date().getFullYear();
                  const vols = e.voluntarios || [];

                  return (
                    <React.Fragment key={e.id}>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {formatDate(e.data)}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {MESES[mes - 1]} / {ano}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setExpandedId(expandedId === e.id ? null : e.id)}
                          className="flex items-center gap-2 group"
                        >
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                            ${vols.length < 4 ? 'bg-red-100 text-red-700'
                              : vols.length > 8 ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-emerald-100 text-emerald-700'}`}>
                            {vols.length} voluntário{vols.length !== 1 ? 's' : ''}
                          </span>
                          <span className="text-xs text-slate-400 group-hover:text-slate-600">
                            {expandedId === e.id ? '▲ ocultar' : '▼ ver'}
                          </span>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="ghost" size="sm"
                            onClick={() => { setFormError(null); setEditTarget(e); }}
                          >
                            Editar
                          </Button>
                          <Button
                            variant="ghost" size="sm"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() => setDeleteTarget(e)}
                          >
                            Remover
                          </Button>
                        </div>
                      </td>
                    </tr>
                    {/* Linha expandida com lista de voluntários */}
                    {expandedId === e.id && (
                      <tr className="bg-slate-50">
                        <td colSpan={4} className="px-6 py-3">
                          <div className="flex flex-wrap gap-2">
                            {vols.length === 0
                              ? <span className="text-xs text-slate-400">Nenhum voluntário nesta escala.</span>
                              : vols.map((v) => (
                                  <Badge key={v.id} variant="slate">{v.nome}</Badge>
                                ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Gerar Modal */}
      <Modal isOpen={showGerarModal} title="Gerar nova escala" onClose={() => setShowGerarModal(false)}>
        <EscalaForm
          onSubmit={handleGerar}
          onCancel={() => setShowGerarModal(false)}
          isLoading={formLoading}
          error={formError}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={Boolean(editTarget)} title="Editar escala" onClose={() => setEditTarget(null)} size="lg">
        {editTarget && (
          <EscalaEditForm
            escala={editTarget}
            todosVoluntarios={voluntarios}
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
        title="Remover escala"
        message={`Remover escala do dia ${deleteTarget ? formatDate(deleteTarget.data) : ''}?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={formLoading}
      />
    </div>
  );
}

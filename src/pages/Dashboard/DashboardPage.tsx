// ============================================================
// pages/Dashboard/DashboardPage.tsx
// Visão geral do sistema — carrega dados de ambos os recursos
// ============================================================

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useVoluntarios } from '../../hooks/useVoluntarios';
import { useEscalas } from '../../hooks/useEscalas';
import { PageHeader } from '../../components/layout/PageHeader';
import { LoadingSpinner } from '../../components/ui';
import { MESES, formatDate } from '../../utils/error';

export default function DashboardPage() {
  const { voluntarios, listar: listarVol, isLoading: loadVol } = useVoluntarios();
  const { escalas, listar: listarEsc, isLoading: loadEsc } = useEscalas();

  useEffect(() => {
    listarVol();
    listarEsc();
  }, [listarVol, listarEsc]);

  const now = new Date();
  const mesAtual = now.getMonth() + 1;
  const anoAtual = now.getFullYear();

  const escalasMesAtual = escalas.filter(
    (e) => e.mes === mesAtual && e.ano === anoAtual
  );

  const proximasEscalas = escalas
    .filter((e) => new Date(e.data) >= now)
    .sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime())
    .slice(0, 5);

  if (loadVol || loadEsc) return <LoadingSpinner />;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`${MESES[mesAtual - 1]} de ${anoAtual}`}
      />

      <div className="px-8 pb-8 space-y-8">
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatCard
            label="Voluntários ativos"
            value={voluntarios.length}
            color="emerald"
            icon="👥"
            href="/voluntarios"
          />
          <StatCard
            label={`Escalas em ${MESES[mesAtual - 1]}`}
            value={escalasMesAtual.length}
            color="blue"
            icon="📅"
            href="/escalas"
          />
          <StatCard
            label="Total de escalas"
            value={escalas.length}
            color="violet"
            icon="📋"
            href="/escalas"
          />
        </div>

        {/* Próximas datas */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800">Próximas escalas</h2>
          </div>
          {proximasEscalas.length === 0 ? (
            <p className="px-6 py-8 text-sm text-slate-400 text-center">
              Nenhuma escala futura cadastrada.{' '}
              <Link to="/escalas" className="text-emerald-600 hover:underline">Gerar escala</Link>
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-3 text-left">Data</th>
                  <th className="px-6 py-3 text-left">Mês / Ano</th>
                  <th className="px-6 py-3 text-left">Voluntários escalados</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {proximasEscalas.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 font-medium text-slate-800">
                      {formatDate(e.data)}
                    </td>
                    <td className="px-6 py-3 text-slate-600">
                      {MESES[e.mes - 1]} / {e.ano}
                    </td>
                    <td className="px-6 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                        ${e.voluntarios.length < 4 ? 'bg-red-100 text-red-700'
                          : e.voluntarios.length > 8 ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-emerald-100 text-emerald-700'}`}>
                        {e.voluntarios.length} voluntário{e.voluntarios.length !== 1 ? 's' : ''}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Regra de negócio visível */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-6 py-4">
          <p className="text-sm font-medium text-amber-800 mb-1">📌 Regras de escala</p>
          <p className="text-sm text-amber-700">
            Cada sábado deve ter entre <strong>4</strong> e <strong>8 voluntários</strong>.
            A disponibilidade de cada voluntário é respeitada na geração automática.
          </p>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  color: 'emerald' | 'blue' | 'violet';
  icon: string;
  href: string;
}

const colorMap = {
  emerald: 'bg-emerald-50 border-emerald-100 text-emerald-600',
  blue:    'bg-blue-50 border-blue-100 text-blue-600',
  violet:  'bg-violet-50 border-violet-100 text-violet-600',
};

function StatCard({ label, value, color, icon, href }: StatCardProps) {
  return (
    <Link
      to={href}
      className={`rounded-xl border p-6 flex items-center gap-4 hover:shadow-md transition-shadow ${colorMap[color]}`}
    >
      <span className="text-3xl">{icon}</span>
      <div>
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-sm opacity-80 mt-0.5">{label}</p>
      </div>
    </Link>
  );
}

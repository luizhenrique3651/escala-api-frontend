# 📘 Como adicionar uma nova funcionalidade

> Exemplo prático: adicionar **Relatórios** ao sistema.
> Siga sempre esta ordem — é a mesma lógica do Spring Boot.

---

## Passo 1 — Criar o tipo (DTO)

Em `src/types/index.ts`, adicione a interface:

```ts
// Equivalente ao seu RelatorioResponseDTO
export interface Relatorio {
  id: number;
  mes: number;
  ano: number;
  totalVoluntarios: number;
  totalEscalas: number;
  geradoEm: string;
}
```

---

## Passo 2 — Criar a chamada API

Crie `src/api/relatorios.api.ts`:

```ts
import { apiClient } from './client';
import type { Relatorio } from '../types';

export const relatoriosApi = {
  // GET /crescer-aprender/relatorios?mes=8&ano=2025
  buscar: async (mes: number, ano: number): Promise<Relatorio> => {
    const response = await apiClient.get<Relatorio>(
      '/crescer-aprender/relatorios',
      { params: { mes, ano } }
    );
    return response.data;
  },
};
```

---

## Passo 3 — Criar o hook (Service)

Crie `src/hooks/useRelatorios.ts`:

```ts
import { useState, useCallback } from 'react';
import { relatoriosApi } from '../api/relatorios.api';
import type { Relatorio } from '../types';
import { extractErrorMessage } from '../utils/error';

export function useRelatorios() {
  const [relatorio, setRelatorio] = useState<Relatorio | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]         = useState<string | null>(null);

  const buscar = useCallback(async (mes: number, ano: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await relatoriosApi.buscar(mes, ano);
      setRelatorio(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { relatorio, isLoading, error, buscar };
}
```

---

## Passo 4 — Criar a página

Crie `src/pages/Relatorios/RelatoriosPage.tsx`:

```tsx
import React, { useState } from 'react';
import { useRelatorios } from '../../hooks/useRelatorios';
import { PageHeader } from '../../components/layout/PageHeader';
import { Button, Select, LoadingSpinner, Alert } from '../../components/ui';
import { MESES } from '../../utils/error';

export default function RelatoriosPage() {
  const { relatorio, isLoading, error, buscar } = useRelatorios();
  const [mes, setMes] = useState(new Date().getMonth() + 1);
  const [ano, setAno] = useState(new Date().getFullYear());

  return (
    <div>
      <PageHeader title="Relatórios" />
      <div className="px-8 pb-8 space-y-4">
        {error && <Alert variant="error" message={error} />}
        <div className="flex gap-3">
          <Select
            value={mes}
            onChange={(e) => setMes(Number(e.target.value))}
            options={MESES.map((m, i) => ({ value: i + 1, label: m }))}
          />
          <Button onClick={() => buscar(mes, ano)}>Gerar relatório</Button>
        </div>
        {isLoading && <LoadingSpinner />}
        {relatorio && (
          <div className="bg-white rounded-xl border p-6">
            <p>Total de voluntários: {relatorio.totalVoluntarios}</p>
            <p>Total de escalas: {relatorio.totalEscalas}</p>
          </div>
        )}
      </div>
    </div>
  );
}
```

---

## Passo 5 — Registrar a rota

Em `src/routes/index.tsx`, adicione:

```tsx
// 1. Import lazy no topo
const RelatoriosPage = lazy(() => import('../pages/Relatorios/RelatoriosPage'));

// 2. Rota dentro do bloco <PrivateRoute>
<Route path="/relatorios" element={<RelatoriosPage />} />
```

## Passo 6 — Adicionar ao menu

Em `src/components/layout/AppLayout.tsx`, adicione ao array `navItems`:

```tsx
{
  to: '/relatorios',
  label: 'Relatórios',
  icon: <svg>...</svg>,
},
```

---

## Resumo: checklist para qualquer funcionalidade nova

```
□ 1. src/types/index.ts          → interface do DTO
□ 2. src/api/xxx.api.ts          → funções HTTP
□ 3. src/hooks/useXxx.ts         → estado + lógica
□ 4. src/pages/Xxx/XxxPage.tsx   → UI + formulários
□ 5. src/routes/index.tsx        → rota lazy
□ 6. AppLayout.tsx               → item no menu (se necessário)
```

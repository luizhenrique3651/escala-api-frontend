# 📘 Padrões do Projeto

## Nomenclatura de arquivos

| Tipo               | Padrão                     | Exemplo                        |
|--------------------|----------------------------|--------------------------------|
| Página             | `NomePage.tsx`             | `VoluntariosPage.tsx`          |
| Componente         | `NomeDoComponente.tsx`     | `VoluntarioForm.tsx`           |
| Hook               | `useNome.ts`               | `useVoluntarios.ts`            |
| API layer          | `nome.api.ts`              | `voluntarios.api.ts`           |
| Contexto           | `NomeContext.tsx`          | `AuthContext.tsx`              |
| Tipos              | agrupados em `index.ts`    | `src/types/index.ts`           |
| Utilitários        | `nome.ts`                  | `error.ts`                     |

---

## Onde colocar a lógica

```
Regra de ouro: lógica vai no hook, visual vai no componente.

✅ CORRETO
Page → chama useVoluntarios().criar(data)
Hook → faz a requisição, atualiza estado, trata erro

❌ ERRADO
Page → chama axios.post('/voluntarios', data) diretamente
```

---

## Separação de responsabilidades (análoga ao Spring)

```
src/api/         → SÓ HTTP. Sem useState, sem lógica de negócio.
src/hooks/       → SÓ estado + orquestração. Sem JSX, sem estilos.
src/pages/       → SÓ composição visual + eventos. Sem axios direto.
src/components/  → SÓ apresentação. Recebe props, emite eventos.
src/types/       → SÓ interfaces. Sem lógica.
src/utils/       → Funções puras sem efeitos colaterais.
```

---

## Regras de TypeScript

```ts
// ❌ PROIBIDO
const dados: any = response.data;

// ✅ CORRETO — sempre tipar explicitamente
const dados: Voluntario[] = response.data;

// ❌ PROIBIDO — inferência fraca
function criar(data) { ... }

// ✅ CORRETO — tipos explícitos
function criar(data: CreateVoluntarioRequest): Promise<Voluntario> { ... }
```

---

## Padrão de hook (sempre o mesmo esqueleto)

```ts
export function useXxx() {
  // 1. Estado
  const [dados, setDados]     = useState<Tipo[]>([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError]       = useState<string | null>(null);

  // 2. Ações (useCallback para estabilidade de referência)
  const listar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await xxxApi.listar();
      setDados(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. Retorno explícito (como o @Bean expondo a interface)
  return { dados, isLoading, error, listar };
}
```

---

## Padrão de página (sempre o mesmo esqueleto)

```tsx
export default function XxxPage() {
  // 1. Hooks (injeção de dependência)
  const { dados, isLoading, error, listar } = useXxx();

  // 2. Efeito inicial (equivalente ao @PostConstruct)
  useEffect(() => { listar(); }, [listar]);

  // 3. Estado local de UI (modal aberto, item selecionado)
  const [showModal, setShowModal] = useState(false);

  // 4. Handlers de evento
  async function handleSubmit(data: CreateXxxRequest) { ... }

  // 5. Render
  return (
    <div>
      <PageHeader title="Xxx" action={<Button>+ Novo</Button>} />
      {isLoading && <LoadingSpinner />}
      {error && <Alert message={error} />}
      {/* conteúdo */}
      <Modal isOpen={showModal}>
        <XxxForm onSubmit={handleSubmit} />
      </Modal>
    </div>
  );
}
```

---

## Como tratar erros do backend

O backend retorna este JSON em caso de erro:
```json
{
  "timestamp": "...",
  "status": 409,
  "error": "Conflict",
  "message": "Email já está em uso",
  "path": "/crescer-aprender/voluntarios"
}
```

No frontend, `extractErrorMessage()` em `src/utils/error.ts` extrai o campo `message`
e o exibe diretamente para o usuário — sem necessidade de nenhum código extra nos hooks ou páginas.

---

## Variáveis de ambiente

Todas as variáveis acessíveis no código React devem começar com `VITE_`:

```bash
# .env.local (não commitar)
VITE_API_BASE_URL=http://localhost:8080
```

```ts
// Acessar no código
const url = import.meta.env.VITE_API_BASE_URL;
```

Equivalente ao `application.properties` do Spring Boot.

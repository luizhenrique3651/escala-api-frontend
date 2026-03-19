# 📘 React para quem vem do Java

> Se você conhece Spring Boot, você já entende a estrutura deste projeto.
> Este guia mapeia cada conceito Java → React diretamente.

---

## 🗂️ Mapa de conceitos

| Java / Spring Boot         | React / TypeScript               | Onde está neste projeto              |
|----------------------------|----------------------------------|--------------------------------------|
| `@Controller` / `@RestController` | `Page` (componente de página) | `src/pages/`                  |
| `@Service`                 | `Custom Hook` (`useXxx`)         | `src/hooks/`                         |
| `Repository` / JPA         | `API layer` (funções de fetch)   | `src/api/`                           |
| `DTO` (record / class)     | `Interface` TypeScript           | `src/types/index.ts`                 |
| `@Bean` / `ApplicationContext` | `Context` + `Provider`       | `src/context/`                       |
| `@Autowired`               | `useXxx()` (hook injection)      | qualquer componente                  |
| `SecurityContext`          | `AuthContext`                    | `src/context/AuthContext.tsx`        |
| `@PreAuthorize`            | `PrivateRoute`                   | `src/routes/index.tsx`               |
| `Filter` (JWT)             | Axios interceptor                | `src/api/client.ts`                  |
| `@ControllerAdvice`        | `extractErrorMessage()`          | `src/utils/error.ts`                 |
| Singleton scoped Bean      | Context API (global state)       | `AuthContext`, etc.                  |
| `application.properties`  | `.env` (variáveis VITE_)         | `.env.example`                       |

---

## 🔁 Ciclo de vida comparado

### Spring Boot (request HTTP)
```
HTTP Request
  → Filter (JWT)
    → Controller
      → Service
        → Repository
          → Banco
        ← Entity
      ← DTO (Response)
    ← JSON
```

### React (ação do usuário)
```
Evento (clique, submit)
  → Page (chama hook)
    → Hook (gerencia estado + chama api)
      → API layer (axios)
        → Backend Spring Boot
      ← JSON
    ← dados atualizados no estado
  ← UI re-renderiza automaticamente
```

---

## 🧩 Componente = Controller + View

No Spring MVC você tem o `Controller` (lógica) separado do template (View).
Em React, o componente une os dois, mas a separação é mantida via padrão **Container/Presentational**:

```tsx
// Container (lógica) — equivalente ao Controller
function VoluntariosPage() {
  const { voluntarios, listar } = useVoluntarios(); // @Autowired
  useEffect(() => { listar(); }, []);               // @PostConstruct

  return <TabelaVoluntarios dados={voluntarios} />; // delega a View
}

// Presentational (visual puro) — equivalente ao template
function TabelaVoluntarios({ dados }: { dados: Voluntario[] }) {
  return <table>...</table>;
}
```

---

## 🪝 Hook = Service simplificado

O `useVoluntarios()` funciona exatamente como seu `VoluntarioService`:

```java
// Java
@Service
public class VoluntarioService {
    public List<Voluntario> listar() { ... }
    public Voluntario criar(CreateVoluntarioRequest dto) { ... }
}
```

```ts
// React
export function useVoluntarios() {
  const listar = async () => { ... };
  const criar  = async (data) => { ... };
  return { voluntarios, listar, criar };
}
```

A diferença: o hook também gerencia **estado** (loading, error, dados) que o Service Java não precisa.

---

## 📦 State = variável de instância gerenciada

```java
// Java — variável de instância (mutável, não reativa)
private List<Voluntario> voluntarios = new ArrayList<>();
```

```ts
// React — state (imutável, dispara re-render ao mudar)
const [voluntarios, setVoluntarios] = useState<Voluntario[]>([]);
```

Regra de ouro: **nunca mute o state diretamente** — sempre use o setter (`setVoluntarios`).
É como se toda variável fosse `final` e você precisasse criar uma nova instância.

---

## 🎁 Props = parâmetros de método

```java
// Java
public void renderizarTabela(List<Voluntario> dados) { ... }
```

```tsx
// React
function TabelaVoluntarios({ dados }: { dados: Voluntario[] }) { ... }
// Chamado como:
<TabelaVoluntarios dados={voluntarios} />
```

Props fluem **só para baixo** (pai → filho), assim como parâmetros de método.

---

## 🔐 Context = Singleton / Bean global

O `AuthContext` é equivalente ao `SecurityContextHolder` do Spring Security:

```java
// Java — acessa o usuário autenticado de qualquer lugar
SecurityContextHolder.getContext().getAuthentication();
```

```ts
// React — acessa auth de qualquer componente
const { user, isAuthenticated, logout } = useAuth();
```

Funciona porque o `<AuthProvider>` envolve toda a aplicação no `App.tsx` —
exatamente como um Bean com escopo `@ApplicationScoped`.

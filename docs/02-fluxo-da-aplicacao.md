# 📘 Fluxo da Aplicação

## Diagrama completo

```
┌─────────────────────────────────────────────────────────────┐
│                        USUÁRIO                              │
│              (clica em "Novo voluntário")                   │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  PAGE (VoluntariosPage)                     │
│  Equivalente: @Controller                                   │
│  • Gerencia modais abertos/fechados                         │
│  • Chama o hook para operações                              │
│  • Exibe feedback (loading, erro, sucesso)                  │
└───────────────────────────┬─────────────────────────────────┘
                            │ chama useVoluntarios().criar()
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                HOOK (useVoluntarios)                        │
│  Equivalente: @Service                                      │
│  • Gerencia estado: isLoading, error, dados                 │
│  • Delega a chamada HTTP para a API layer                   │
│  • Atualiza o estado local após resposta                    │
└───────────────────────────┬─────────────────────────────────┘
                            │ chama voluntariosApi.criar()
                            ▼
┌─────────────────────────────────────────────────────────────┐
│               API LAYER (voluntarios.api.ts)                │
│  Equivalente: Repository / RestTemplate                     │
│  • Só faz a chamada HTTP via axios                          │
│  • Não conhece estado, não conhece UI                       │
└───────────────────────────┬─────────────────────────────────┘
                            │ POST /crescer-aprender/voluntarios
                            │ Authorization: Bearer <token>  ← interceptor automático
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND Spring Boot (Java)                     │
│  • JwtFilter valida o token                                 │
│  • VoluntarioController recebe o DTO                        │
│  • VoluntarioService aplica regras de negócio               │
│  • Repository salva no PostgreSQL                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Fluxo de autenticação

```
LoginPage
  → useAuth().login({ username, password })
    → authApi.login()  →  POST /auth/login
      ← token JWT (string pura)
    ← token salvo em localStorage
  ← navigate('/dashboard')

Toda requisição seguinte:
  api/client.ts interceptor
    → lê token do localStorage
    → adiciona header: Authorization: Bearer <token>
```

---

## Fluxo de erro

```
API retorna 401
  → interceptor do axios detecta
    → remove token do localStorage
    → redireciona para /login (window.location)

API retorna 4xx/5xx com ErrorResponse JSON
  → extractErrorMessage() extrai o campo "message"
    → hook armazena em state: error
      → Page exibe <Alert variant="error" message={error} />
```

---

## Renderização condicional (equivalente ao if no template)

```tsx
// Em Spring MVC / Thymeleaf
// th:if="${isLoading}" → spinner
// th:unless="${#lists.isEmpty(lista)}" → tabela

// Em React
{isLoading && <LoadingSpinner />}
{!isLoading && voluntarios.length === 0 && <EmptyState />}
{!isLoading && voluntarios.length > 0 && <Tabela dados={voluntarios} />}
```

---

## Proteção de rotas (equivalente ao Spring Security)

```
Usuário acessa /voluntarios sem token
  → PrivateRoute verifica useAuth().isAuthenticated
    → false → <Navigate to="/login" />   ← equivalente ao 302 redirect do Spring

Usuário acessa /login com token válido
  → LoginPage não precisa redirecionar (PrivateRoute já cuida)
```

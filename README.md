# Escala Crescer & Aprender — Frontend

Frontend React + TypeScript para o sistema de gestão de escalas de voluntários do projeto **Crescer & Aprender**.

## 🚀 Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variável de ambiente
cp .env.example .env.local
# Edite VITE_API_BASE_URL com a URL do backend

# 3. Rodar em desenvolvimento
npm run dev
# Abre em http://localhost:3000

# 4. Build de produção
npm run build
```

O Vite já está configurado com **proxy** para o backend:
qualquer requisição para `/auth` ou `/crescer-aprender` é redirecionada para `http://localhost:8080`.
Não é necessário configurar CORS em desenvolvimento.

## 🔑 Credenciais padrão (backend)

```
Email:  admin@email.com
Senha:  cresceraprender
```

## 📁 Estrutura

```
src/
  api/           → Chamadas HTTP (equivalente ao Repository)
  components/    → Componentes reutilizáveis
  context/       → Estado global (equivalente ao Bean Singleton)
  hooks/         → Lógica de negócio (equivalente ao Service)
  pages/         → Telas (equivalente ao Controller)
  routes/        → Rotas protegidas (equivalente ao Spring Security)
  types/         → Interfaces TypeScript (equivalente aos DTOs)
  utils/         → Funções utilitárias puras
docs/            → Documentação arquitetural para devs Java
```

## 📚 Documentação

Consulte a pasta `docs/` para guias completos:

- `01-react-para-dev-java.md` — Mapa de conceitos Spring → React
- `02-fluxo-da-aplicacao.md` — Diagrama completo de fluxo
- `03-como-adicionar-funcionalidade.md` — Passo a passo para novas features
- `04-padroes-do-projeto.md` — Regras de nomenclatura, onde colocar código

## 🔌 Endpoints consumidos

| Método | Endpoint                                              | Autenticação    |
|--------|-------------------------------------------------------|-----------------|
| POST   | `/auth/login`                                         | Pública         |
| GET    | `/crescer-aprender/voluntarios`                       | JWT             |
| GET    | `/crescer-aprender/voluntarios/{id}`                  | JWT             |
| POST   | `/crescer-aprender/voluntarios`                       | COORDENADOR     |
| PUT    | `/crescer-aprender/voluntarios/{id}`                  | JWT             |
| DELETE | `/crescer-aprender/voluntarios/{id}`                  | COORDENADOR     |
| GET    | `/crescer-aprender/escala`                            | JWT             |
| GET    | `/crescer-aprender/escala/byId/{id}`                  | JWT             |
| GET    | `/crescer-aprender/escala/byDate/{data}`              | JWT             |
| GET    | `/crescer-aprender/escala/buscar-por-mes-ano-voluntario` | JWT          |
| POST   | `/crescer-aprender/escala`                            | COORDENADOR     |
| PUT    | `/crescer-aprender/escala/{id}`                       | COORDENADOR     |
| DELETE | `/crescer-aprender/escala/{id}`                       | COORDENADOR     |

## 🛠️ Stack

- React 18 + TypeScript
- Vite (build tool)
- React Router v6 (roteamento)
- Axios (HTTP client)
- Tailwind CSS (estilos)

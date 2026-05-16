# Stack Tecnológico - PWA para Personal Trainers

## Frontend
- **Framework:** Next.js (App Router).
- **Linguagem:** TypeScript (Strict Mode).
- **Estilização:** Vanilla CSS (CSS Modules). Foco em variáveis CSS para temas Brutalistas.
- **Integração PWA:** `@ducanh2912/next-pwa` (Service Workers, Manifesto, cache NetworkFirst).

## Backend & Infraestrutura
- **Backend-as-a-Service:** Supabase.
  - **Bibliotecas:** `@supabase/supabase-js`, `@supabase/ssr`.
  - **Inicialização:** Padrão `async createServerClient()` mandatório para Server Components/Actions para garantir segurança e contexto de cookies.
  - **Banco de Dados:** PostgreSQL com Row Level Security (RLS) mandatório para isolamento de dados.
  - **Autenticação:** Supabase Auth (Links Mágicos via convite admin, proibindo auto-registro).
- **Hospedagem & CI/CD:** Vercel (Integração Nativa com GitHub e Supabase).

## Ferramentas & Bibliotecas
- **Busca de Dados:** TanStack Query v5 (React Query) para cache e Sincronização Offline.
- **Gráficos (Planejado):** TanStack Charts ou Recharts para evolução do aluno.
- **Notificações (Planejado):** Web Push API.
- **Ícones:** Lucide React ou Phosphor Icons.
- **Qualidade de Código:** 
  - **Linting:** ESLint (Google Style Guide).
  - **Tipagem:** Sistema de Tipos Compartilhados (`src/lib/types.ts`).
  - **Testes:** Vitest + React Testing Library.


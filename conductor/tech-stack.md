# Stack Tecnológico - PWA Fitness Conductor

## Frontend
- **Framework:** Next.js 15.5.18 (App Router)
- **Linguagem:** TypeScript ^5.0.0 (Strict Mode)
- **UI:** React 19.0.0
- **Estilização:** Vanilla CSS (CSS Modules) + CSS Variables
- **PWA:** @ducanh2912/next-pwa (Service Workers, NetworkFirst caching)

## Backend & Infraestrutura
- **BaaS:** Supabase
  - **Bibliotecas:** `@supabase/supabase-js` ^2.105.4, `@supabase/ssr` ^0.10.3
  - **Cliente:** `createServerClient()` para Server Components/Actions
  - **Banco:** PostgreSQL com Row Level Security (RLS)
  - **Auth:** Supabase Auth (convite admin, não auto-registro)
- **Hospedagem:** Vercel (GitHub integration)

## Bibliotecas
- **Estado:** TanStack Query v5 ^5.100.10
- **Gráficos:** Recharts ^3.8.1
- **Validação:** Zod ^4.4.3
- **Ícones:** Lucide React ^1.16.0
- **Notificações:** Web Push API + web-push ^3.6.7

## Qualidade de Código
- **Testes:** Vitest + React Testing Library
- **Linting:** ESLint (next/core-web-vitals, custom rules)
- **Tipagem:** `src/lib/types.ts` centralizado

## Versões Atuais (package.json)
```json
{
  "next": "15.5.18",
  "react": "^19.0.0",
  "typescript": "^5.0.0",
  "@supabase/supabase-js": "^2.105.4",
  "@tanstack/react-query": "^5.100.10",
  "zod": "^4.4.3"
}
```
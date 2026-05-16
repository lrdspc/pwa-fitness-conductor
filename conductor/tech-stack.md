# Stack Tecnológico - PWA para Personal Trainers

## Frontend
- **Framework:** Next.js (App Router).
- **Linguagem:** TypeScript.
- **Estilização:** Vanilla CSS (CSS Modules). Ideal para criar a estética Brutalista personalizada sem a sobrecarga de frameworks utilitários.
- **Integração PWA:** `next-pwa` (Service Workers, Manifesto, suporte Offline).

## Backend & Infraestrutura
- **Backend-as-a-Service:** Supabase.
  - **Bibliotecas:** `@supabase/supabase-js`, `@supabase/ssr`.
  - **Banco de Dados:** PostgreSQL.
  - **Autenticação:** Supabase Auth (Links Mágicos, OAuth).
  - **Storage:** Supabase Storage (para fotos/vídeos de progresso dos alunos).
- **Hospedagem & CI/CD:** Vercel (integrado com GitHub).

## Ferramentas & Bibliotecas
- **Busca de Dados:** TanStack Query (React Query) para cache robusto e sincronização offline.
- **Ícones:** Lucide React ou Phosphor Icons (para um visual bruto/funcional).
- **Controle de Versão:** GitHub.

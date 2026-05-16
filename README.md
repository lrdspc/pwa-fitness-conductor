# PWA para Personal Trainers

Este é um Progressive Web App (PWA) desenhado para Personal Trainers gerenciarem seus alunos, treinos e evoluções físicas. O projeto utiliza uma estética "Brutalista" e foco em funcionalidade offline.

## Tecnologias Core

- **Framework:** Next.js (App Router)
- **Banco de Dados/Auth:** Supabase
- **Validação:** Zod
- **Estilo:** Vanilla CSS (Brutalist Design)
- **PWA:** @ducanh2912/next-pwa
- **Testes:** Vitest + React Testing Library

## Estrutura do Projeto

- `/src/app`: Rotas e Server Actions.
- `/src/components`: Componentes UI reutilizáveis (estilo brutalista).
- `/src/lib`: Utilitários, clientes Supabase e tipos globais.
- `/supabase/migrations`: Histórico de alterações do banco de dados.
- `/conductor`: Documentação de gestão do projeto (Tracks, Specs, Planos).

## Como Rodar o Projeto

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env.local` baseado no `.env.example` (se disponível) com suas credenciais do Supabase:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=seu-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
   SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Rode os testes:**
   ```bash
   npm test
   ```

## Funcionalidades Implementadas

- [x] Onboarding de Treinador e Aluno.
- [x] Convite de Alunos via Treinador.
- [x] Construtor de Treinos Dinâmico.
- [x] Player de Treino para Alunos.
- [x] **Módulo de Avaliações Físicas Periódicas** (Peso, Circunferências, Dobras).
- [x] Segurança via RLS (Row Level Security) no Supabase.
- [x] Internacionalização completa para PT-BR.

## Documentação de Desenvolvimento

Para entender as decisões de arquitetura e o progresso atual, consulte a pasta `/conductor`.
- `conductor/product.md`: Visão geral do produto.
- `conductor/tech-stack.md`: Detalhes da pilha tecnológica.
- `conductor/tracks.md`: Registro de trilhas de desenvolvimento.

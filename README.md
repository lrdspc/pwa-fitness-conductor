# PWA Fitness Conductor

Progressive Web App para Personal Trainers gerenciarem alunos, treinos e evoluções físicas.

## 🚀 Produção

| Serviço | URL |
|---------|-----|
| **App** | https://pwa-fitness-conductor.vercel.app |
| **GitHub** | https://github.com/lrdspc/pwa-fitness-conductor |
| **Supabase** | https://pgrdfrsjjszadjtshdui.supabase.co |

## 🛠 Tecnologias

| Categoria | Tecnologia |
|-----------|------------|
| Framework | Next.js 15.5.18 (App Router) |
| Linguagem | TypeScript ^5.0.0 |
| Backend | Supabase (PostgreSQL, Auth, RLS) |
| Validação | Zod |
| Estilo | Vanilla CSS (Brutalist Design) |
| PWA | @ducanh2912/next-pwa |
| Estado | TanStack Query v5 |
| Testes | Vitest + React Testing Library |
| Ícones | Lucide React |
| Gráficos | Recharts |

## 📁 Estrutura

```
├── src/
│   ├── app/              # Rotas, Server Actions, Layouts
│   ├── components/       # Componentes UI (Brutalist)
│   ├── lib/              # Utilitários, Supabase client, tipos
│   └── test/             # Configuração de testes
├── supabase/
│   └── migrations/       # Schema do banco de dados
├── public/               # Assets estáticos, PWA manifest
└── conductor/            # Documentação de gestão
```

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
# Copie .env.example para .env.local e preencha com suas credenciais

# Iniciar desenvolvimento
npm run dev

# Rodar testes
npm test

# Build produção
npm run build
```

## ✅ Funcionalidades

- [x] Autenticação (Treinadores e Alunos)
- [x] Onboarding de Usuários
- [x] Convite de Alunos via Email
- [x] Construtor de Treinos
- [x] Player de Treino com Timers
- [x] Avaliações Físicas Periódicas
- [x] Gráficos de Evolução
- [x] Chat em Tempo Real
- [x] Notificações Push
- [x] PWA (Offline capable)
- [x] Segurança RLS

## 📚 Documentação

| Arquivo | Descrição |
|---------|-----------|
| `conductor/index.md` | Índice da documentação |
| `conductor/product.md` | Visão do produto |
| `conductor/tech-stack.md` | Stack tecnológica |
| `conductor/database.md` | Schema do banco |
| `conductor/workflow.md` | Fluxo de desenvolvimento |
| `conductor/email-setup.md` | Configuração de emails |

## 🧪 Testes

```
22 test files
66 tests passing
Coverage threshold: 80%
```

## 📄 Licença

MIT
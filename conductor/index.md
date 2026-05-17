# Project Context

## Production
- **App**: https://pwa-fitness-conductor.vercel.app
- **GitHub**: https://github.com/lrdspc/pwa-fitness-conductor
- **Supabase**: https://pgrdfrsjjszadjtshdui.supabase.co

## Definition
- [Product Overview](./product.md)
- [Product Guidelines](./product-guidelines.md)
- [Tech Stack](./tech-stack.md)

## Infrastructure
- [Database Schema](./database.md)
- [Email Setup](./email-setup.md)

## Workflow
- [Development Workflow](./workflow.md)
- [Code Style Guides](./code_styleguides/)
  - [General](./code_styleguides/general.md)
  - [TypeScript](./code_styleguides/typescript.md)
  - [HTML/CSS](./code_styleguides/html-css.md)

## Management
- [Tracks Registry](./tracks.md)
- [Tracks Directory](./tracks/)
- [Archive](./archive/)

## Quick Commands

```bash
# Development
npm run dev

# Tests
npm test

# Build
npm run build

# Lint
npm run lint

# Deploy to Vercel
vercel --prod
```

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://pgrdfrsjjszadjtshdui.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xsFZU3loYiZsIL4zjuubPg_bNqoapKk
SUPABASE_SERVICE_ROLE_KEY=<secret>
NEXT_PUBLIC_SITE_URL=https://pwa-fitness-conductor.vercel.app
```
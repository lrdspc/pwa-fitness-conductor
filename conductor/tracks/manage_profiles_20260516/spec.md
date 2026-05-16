# Specification - Gestão de Perfis e Dashboard Inicial

## Overview
Esta track foca na implementação do sistema de perfis de usuário (Trainer vs Student) e na criação da estrutura básica do Dashboard, garantindo que usuários autenticados sejam direcionados para a visão correta.

## Objectives
- Criar a tabela `profiles` no Supabase via migrações/instruções SQL.
- Implementar um fluxo de "Onboarding" para novos usuários escolherem seu papel (Trainer ou Student).
- Desenvolver o layout base do Dashboard com navegação brutalista.
- Proteger rotas baseadas na sessão e no perfil do usuário.

## Requirements
- Tabela `profiles` vinculada a `auth.users`.
- Role-based Access Control (RBAC) simples (trainer/student).
- UI Brutalista seguindo as `product-guidelines.md`.
- Testes unitários para as novas páginas e componentes de Dashboard.

## UI/UX Flow
1. **Login:** Usuário faz login.
2. **Profile Check:** O sistema verifica se o usuário tem um perfil.
3. **Onboarding (se necessário):** Se não houver perfil, mostra tela de escolha de papel.
4. **Dashboard:** Redireciona para `/dashboard/trainer` ou `/dashboard/student`.

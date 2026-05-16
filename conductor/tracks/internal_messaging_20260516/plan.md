# Plano de Implementação: Chat Interno

## Fase 1: Banco de Dados e Realtime
- [ ] Criar migração SQL para a tabela `messages`.
- [ ] Configurar RLS para isolar as conversas.
- [ ] Habilitar o Realtime na tabela `messages` no painel do Supabase (ou via migração se possível).

## Fase 2: Server Actions e Hook
- [ ] Criar Server Action `sendMessage`.
- [ ] Criar Hook personalizado `useChat(receiverId)` para gerenciar o estado da conversa e as inscrições em tempo real.

## Fase 3: Interface do Chat
- [ ] Criar o componente `ChatWindow` com scroll infinito/histórico.
- [ ] Implementar o componente `ChatInput` com suporte a envio por Enter.
- [ ] Adicionar um botão de chat flutuante ou link proeminente no dashboard.

## Fase 4: Integrações e Polimento
- [ ] Integrar com Web Push para enviar notificações de novas mensagens offline.
- [ ] Adicionar indicadores de "digitando..." (opcional).
- [ ] Testar latência e concorrência.
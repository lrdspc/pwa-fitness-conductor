# Especificação: Notificações Web Push

## Objetivo
Aumentar a retenção de alunos enviando lembretes proativos de treino via notificações do navegador, funcionando mesmo quando o PWA está fechado.

## Requisitos Funcionais
1. **Inscrição:** O usuário (aluno) deve poder autorizar o recebimento de notificações no dashboard.
2. **Armazenamento:** Salvar a `PushSubscription` de forma segura no banco de dados vinculada ao perfil.
3. **Lembretes Agendados:** Enviar notificações automáticas baseadas no horário de treino ou inatividade (fase posterior, foco inicial na infraestrutura).
4. **Envio Manual:** Permitir que o treinador envie uma "cutucada" ou mensagem rápida via push.

## Requisitos Técnicos
- **Protocolo:** Web Push Protocol (VAPID).
- **Service Worker:** Atualizar o `sw.js` para escutar o evento `push` e exibir a notificação.
- **Banco de Dados:** Tabela `push_subscriptions` vinculada ao `user_id`.
- **Biblioteca:** `web-push` no Node.js para disparar as notificações.
- **Segurança:** Apenas usuários autenticados podem registrar assinaturas; RLS configurado.

## UX/UI
- Brutalista: Pedido de permissão claro, sem "popups" intrusivos sem contexto. Botão de "Ativar Notificações" visível no perfil/dashboard.
- Suporte Offline: O Service Worker gerencia a fila de mensagens recebidas.
# Plano de Implementação: Notificações Web Push

## Fase 1: Infraestrutura e Backend
- [ ] Instalar dependência `web-push`.
- [ ] Criar migração SQL para tabela `push_subscriptions` (id, user_id, subscription_json, created_at).
- [ ] Gerar chaves VAPID (Public/Private) e configurar variáveis de ambiente.
- [ ] Criar Server Action para salvar a assinatura recebida do cliente.

## Fase 2: Service Worker e Client-Side
- [ ] Atualizar o Service Worker para lidar com o evento `push` e `notificationclick`.
- [ ] Criar componente de UI/Hook para solicitar permissão e obter a assinatura do navegador.
- [ ] Implementar lógica para evitar duplicidade de assinaturas e lidar com revogação de permissões.

## Fase 3: Lógica de Envio
- [ ] Criar Server Action utilitária `sendPushNotification(userId, payload)`.
- [ ] Integrar o envio de push em eventos existentes (ex: novo treino atribuído).

## Fase 4: Validação
- [ ] Testar em dispositivos Android (PWA instalado).
- [ ] Validar comportamento quando o app está em foreground vs background.
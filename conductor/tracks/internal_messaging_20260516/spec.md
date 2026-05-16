# Especificação: Chat Interno

## Objetivo
Centralizar a comunicação entre treinador e aluno dentro do aplicativo, evitando o uso de canais externos e mantendo todo o histórico de suporte vinculado ao progresso do aluno.

## Requisitos Funcionais
1. **Mensagens em Tempo Real:** Envio e recebimento instantâneo de mensagens.
2. **Histórico de Conversa:** Carregamento de mensagens anteriores.
3. **Identificação de Remetente:** Distinção clara entre mensagens do treinador e do aluno.
4. **Notificações:** Integração com o sistema de Web Push para avisar sobre novas mensagens.
5. **Privacidade:** Cada aluno só conversa com seu treinador vinculado.

## Requisitos Técnicos
- **Tecnologia:** Supabase Realtime (Broadcast/Presence).
- **Banco de Dados:** Tabela `messages` (id, sender_id, receiver_id, content, created_at).
- **Segurança (RLS):** Garantir que usuários só vejam mensagens onde são remetentes ou destinatários.
- **UI:** Interface de chat otimizada para mobile, seguindo o design brutalista.

## UX/UI
- Bubbles de chat com bordas pretas e sombras sólidas.
- Mensagens próprias em Verde Neon (#39FF14), mensagens recebidas em Branco ou Cinza Claro.
- Campo de input fixo no rodapé.
- Scroll automático para a última mensagem.
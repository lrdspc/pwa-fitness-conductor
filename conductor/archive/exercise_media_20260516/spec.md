# Specification: Integração de Mídia e Galeria de Exercícios

## Context
Alunos muitas vezes têm dúvidas sobre a execução correta de exercícios. Atualmente, o app exibe apenas o nome. Esta track visa associar vídeos demonstrativos (YouTube/Vimeo) ou GIFs a cada exercício para melhorar a segurança e autonomia do aluno.

## Requirements
1. **Schema Update**: Adicionar campo `video_url` e `thumbnail_url` à tabela `exercises`.
2. **Trainer UI**: Permitir que o treinador visualize e (opcionalmente) edite o link do vídeo ao listar exercícios ou montar treinos.
3. **Student UI**: Exibir um botão/ícone de "Ver Execução" no `WorkoutPlayer` que abre o vídeo em um modal ou área expansível.
4. **PWA Optimization**: Configurar o service worker para tentar cachear as mídias (ou thumbnails) quando possível.

## Design
- Botão discreto de "Play" ao lado do nome do exercício no `WorkoutPlayer`.
- Modal brutalista (borda grossa, alto contraste) para exibição do vídeo.
- Fallback para imagem/GIF se o vídeo não carregar.

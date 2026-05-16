# Especificação: Timers de Descanso

## Objetivo
Melhorar a cadência dos treinos permitindo que treinadores prescrevam tempos de descanso exatos para cada exercício, e que os alunos os sigam através de um contador visual automático.

## Requisitos Funcionais
1. **Prescrição:** O treinador pode definir o tempo de descanso (em segundos) ao adicionar um exercício a um treino.
2. **Execução Automática:** Quando o aluno registra uma série no `WorkoutPlayer`, o timer deve iniciar automaticamente.
3. **Feedback Visual/Sonoro:** A interface deve mostrar o tempo regressivo de forma proeminente (estilo brutalista). Quando o tempo acabar, deve haver um alerta visual (e idealmente sonoro/háptico).
4. **Controle Manual:** O aluno pode pular o descanso, pausar ou adicionar mais tempo (opcional).

## Requisitos Técnicos
- **Banco de Dados:** Adicionar coluna `rest_seconds` (INT, default 60) à tabela `workout_exercises`.
- **Validação (Zod):** Atualizar `WorkoutExerciseSchema` para incluir `rest_seconds`.
- **UI Treinador:** Novo campo de input no `WorkoutBuilder`.
- **UI Aluno:** Componente de timer sobreposto ou integrado à tela de logging no `WorkoutPlayer`.
- **Áudio:** Tocar um "beep" simples ao final do timer (necessário interagir com a API de Áudio HTML5 se permitido, senão feedback visual vibrante).
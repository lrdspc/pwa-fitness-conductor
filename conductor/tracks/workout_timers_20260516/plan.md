# Plano de Implementação: Timers de Descanso

## Fase 1: Atualização de Banco de Dados e Esquemas
- [ ] Criar arquivo de migração SQL para adicionar a coluna `rest_seconds` (tipo `INTEGER`, default `60`) na tabela `workout_exercises`.
- [ ] Atualizar o tipo TypeScript para exercícios e o Zod Schema (`WorkoutExerciseSchema`) no arquivo `src/lib/validations.ts`.
- [ ] Atualizar testes unitários das actions (`workout-actions.test.ts`) se necessário.

## Fase 2: Interface do Treinador (Prescrição)
- [ ] Modificar o componente `WorkoutBuilder.tsx` para incluir um campo de entrada para o tempo de descanso (em segundos) para cada exercício.
- [ ] Garantir que o valor predefinido seja 60 segundos, ajustável pelo treinador.
- [ ] Validar a submissão para garantir que o tempo está sendo salvo corretamente via a server action correspondente.

## Fase 3: Interface do Aluno (Player)
- [ ] No componente `WorkoutPlayer.tsx`, criar a lógica de estado do timer (`restTimeRemaining`, `isResting`).
- [ ] Implementar a exibição visual do contador (design brutalista: números grandes, alto contraste).
- [ ] Ligar o início do timer à ação de "Registrar Série" (`logSet`).
- [ ] Adicionar botão para "Pular Descanso" que zera o timer imediatamente.
- [ ] (Opcional) Adicionar feedback sonoro/visual vibrante ao chegar no zero.

## Fase 4: Testes e Verificação
- [ ] Atualizar ou adicionar novos testes para a renderização do timer no `WorkoutPlayer.test.tsx`.
- [ ] Testar manualmente toda a jornada ponta-a-ponta, desde a criação do treino até a finalização de uma série.
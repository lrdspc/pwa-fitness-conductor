# Plano de Implementação: Avaliações Físicas Periódicas

## Fase 1: Infraestrutura de Dados
- [ ] Criar migração Supabase para a tabela `physical_metrics`.
- [ ] Configurar RLS para `physical_metrics`.
- [ ] Definir Zod Schema para validação das métricas em `src/lib/types.ts` ou `src/app/actions/assessment-actions.ts`.

## Fase 2: Server Actions
- [ ] Criar action `savePhysicalAssessment` para inserir/atualizar métricas.
- [ ] Criar action `getStudentAssessments` para listar histórico.

## Fase 3: UI do Treinador
- [ ] Criar formulário de registro de métricas em `/src/app/dashboard/trainer/student/[id]/AssessmentForm.tsx`.
- [ ] Integrar com as Server Actions.

## Fase 4: UI do Aluno
- [ ] Criar visualização de histórico em `/src/app/dashboard/student/assessments/page.tsx`.

## Fase 5: Validação e Testes
- [ ] Escrever testes unitários para as Server Actions.
- [ ] Escrever testes de componente para o formulário.
- [ ] Validar comportamento offline (Sync Manager).

# Plano de Implementação: Avaliações Físicas Periódicas

## Fase 1: Infraestrutura de Dados
- [x] Criar migração Supabase para a tabela `physical_metrics`. [9c4fa2c]
- [x] Configurar RLS para `physical_metrics`. [9c4fa2c]
- [x] Definir Zod Schema para validação das métricas em `src/lib/types.ts` ou `src/app/actions/assessment-actions.ts`. [9c4fa2c]

## Fase 2: Server Actions
- [x] Criar action `savePhysicalAssessment` para inserir/atualizar métricas. [9c4fa2c]
- [x] Criar action `getStudentAssessments` para listar histórico. [9c4fa2c]

## Fase 3: UI do Treinador
- [x] Criar formulário de registro de métricas em `/src/app/dashboard/trainer/student/[id]/AssessmentForm.tsx`. [9c4fa2c]
- [x] Integrar com as Server Actions. [9c4fa2c]

## Fase 4: UI do Aluno
- [x] Criar visualização de histórico em `/src/app/dashboard/student/assessments/page.tsx`. [9c4fa2c]

## Fase 5: Validação e Testes
- [x] Escrever testes unitários para as Server Actions. [9c4fa2c]
- [x] Escrever testes de componente para o formulário. [9c4fa2c]
- [x] Validar comportamento offline (Sync Manager). [9c4fa2c]


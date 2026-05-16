# Plano de Implementação: Visualização de Progresso

## Fase 1: Setup e Dados
- [ ] Instalar `recharts` e `lucide-react` (se necessário para ícones).
- [ ] Criar utilitário de formatação de dados para transformar o histórico do Supabase no formato esperado pelos gráficos.
- [ ] Garantir que as datas sejam formatadas corretamente para o padrão brasileiro (DD/MM).

## Fase 2: Componentes de Gráfico
- [ ] Criar componente `EvolutionChart` genérico e reutilizável.
- [ ] Implementar o gráfico de Peso (LineChart).
- [ ] Implementar o gráfico de Medidas Antropométricas.
- [ ] Estilizar os componentes com o tema Brutalista.

## Fase 3: Integração nas Telas
- [ ] Adicionar os gráficos na página de avaliações do Aluno (`/dashboard/student/assessments`).
- [ ] Adicionar os gráficos na página de detalhes do Aluno para o Treinador (`/dashboard/trainer/student/[id]`).

## Fase 4: Refinamento e Testes
- [ ] Validar a visualização com diferentes quantidades de dados (1 avaliação vs 10 avaliações).
- [ ] Testar performance de renderização no mobile.
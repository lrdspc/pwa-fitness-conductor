# Especificação: Avaliações Físicas Periódicas

## Objetivo
Fornecer uma ferramenta robusta para treinadores registrarem e alunos visualizarem a evolução física por meio de métricas antropométricas e fotos.

## Requisitos Funcionais
1. **Registro de Métricas:** Treinador deve poder registrar peso, dobras cutâneas e circunferências.
2. **Histórico de Avaliações:** Aluno e treinador devem visualizar uma lista cronológica das avaliações.
3. **Fotos de Progresso:** Upload de fotos (frente, costas, lateral). (Opcional nesta fase, mas planejado).
4. **Cálculo Automático:** Cálculo de percentual de gordura (ex: Pollock 7 dobras ou 3 dobras).
5. **Privacidade (RLS):** Apenas o treinador vinculado e o próprio aluno podem ver os dados.

## Requisitos Técnicos
- **Banco de Dados:** Nova tabela `physical_metrics` no Supabase.
- **Validação:** Zod schemas para todas as entradas.
- **UI:** Componentes Brutalistas em `/trainer/student/[id]/assessments` e `/dashboard/assessments`.
- **Offline:** Capacidade de registrar métricas offline para posterior sincronização.

## Métricas a Serem Coletadas
- **Básicas:** Peso (kg), Altura (cm).
- **Circunferências (cm):** Pescoço, Tórax, Cintura, Abdômen, Quadril, Braço (D/E), Coxa (D/E), Panturrilha (D/E).
- **Dobras Cutâneas (mm):** Peitoral, Axilar Média, Tricipital, Subescapular, Abdominal, Supra-ilíaca, Coxa.

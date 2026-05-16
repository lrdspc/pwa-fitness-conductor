# Especificação: Visualização de Progresso

## Objetivo
Transformar dados tabulares de avaliações físicas em insights visuais claros, permitindo que alunos e treinadores identifiquem tendências de progresso.

## Requisitos Funcionais
1. **Gráfico de Peso:** Visualizar a variação do peso ao longo das avaliações.
2. **Gráfico de Medidas:** Comparar a evolução de diferentes perímetros (cintura, abdômen, bíceps, etc.) em um único gráfico ou múltiplos.
3. **Filtros de Tempo:** (Opcional) Visualizar últimos 3 meses, 6 meses ou todo o histórico.
4. **Responsividade:** Os gráficos devem ser perfeitamente legíveis em dispositivos móveis.

## Requisitos Técnicos
- **Biblioteca:** `recharts` (pela flexibilidade e suporte a React).
- **Estilo:** Customização para manter o visual Brutalista (linhas grossas, cores sólidas, fontes mono).
- **Dados:** Consumir da tabela `physical_metrics` via Server Actions existentes ou novas query functions.

## UX/UI
- Gráficos com bordas de 4px pretas.
- Cores de alto contraste: Verde Neon (#39FF14) para peso, Branco ou Cyan para medidas.
- Tooltips simples e diretos.
- Nenhuma animação excessiva (foco na clareza).
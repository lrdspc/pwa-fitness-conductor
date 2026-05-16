# Plano de Implementação: Refinamento de Design

## Fase 1: Fundação (CSS Global)
- [ ] Atualizar `globals.css` com variáveis de design consistentes (font-sizes via `clamp`, spacing, colors).
- [ ] Implementar reset CSS para remover realces de toque nativos e overscroll indesejado.
- [ ] Padronizar estilos de `input`, `select` e `textarea` com bordas grossas.

## Fase 2: Componentes Atômicos
- [ ] Refatorar `BrutalistButton.tsx` para garantir 48px de altura e feedback de clique (active state).
- [ ] Refatorar `BrutalistCard.tsx` para usar sombras sólidas uniformes.
- [ ] Criar/Refatorar `BrutalistInput.tsx` para consistência total.

## Fase 3: Estrutura e Navegação
- [ ] Criar componente `MobileBottomNav` com ícones proeminentes.
- [ ] Atualizar `DashboardLayout.tsx` para ocultar a navegação de desktop em telas pequenas e exibir a nova barra inferior.
- [ ] Garantir que o conteúdo principal tenha o padding necessário para não ficar sob a barra inferior.

## Fase 4: Fluidez das Páginas
- [ ] Revisar `StudentDashboard` e `TrainerDashboard` para usar grids flexíveis em vez de larguras fixas.
- [ ] Otimizar o `WorkoutPlayer` para ocupar 100% da viewport vertical de forma limpa.
- [ ] Ajustar gráficos de evolução para serem totalmente responsivos dentro dos cards.

## Fase 5: Validação
- [ ] Testar em diferentes tamanhos de tela (iPhone SE, Pixel 7, iPad).
- [ ] Verificar contraste e acessibilidade.
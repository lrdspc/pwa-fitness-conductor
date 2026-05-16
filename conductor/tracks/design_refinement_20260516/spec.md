# Especificação: Refinamento de Design e Layout

## Objetivo
Elevar o PWA para um patamar de design profissional, utilizando a estética Brutalista como diferencial competitivo, focando em performance, legibilidade e usabilidade mobile extrema.

## Princípios de Design (Tactile Brutalism 2026)
1. **Geometria Rígida:** Bordas de 3px sólidas, cantos 100% retos (0px radius).
2. **Sombras Sólidas (Hard Shadows):** Offsets claros (`box-shadow: 6px 6px 0px #000;`) para profundidade física.
3. **Tipografia de Impacto:** Uso de `clamp()` para fontes que se adaptam perfeitamente ao tamanho da tela. Fontes pesadas para títulos.
4. **Paleta de Alto Contraste:** Base Off-white (#F4F4F0), Preto (#000000) e Verde Neon (#39FF14).
5. **Layout Fluido:** Uso de CSS Grid e Flexbox com unidades relativas (`vw`, `vh`, `%`) em vez de larguras fixas.

## Melhorias de UX Mobile
1. **Touch Targets:** Mínimo de 48px para todos os elementos clicáveis.
2. **Barra de Navegação:** Implementar uma barra de navegação inferior (Sticky Bottom Nav) para facilitar o alcance do polegar.
3. **Zonas de Conteúdo:** Separação clara de seções usando blocos de cores sólidas e bordas grossas.
4. **Feedback Tátil:** Transições rápidas e feedback visual instantâneo ao tocar em botões.

## Requisitos Técnicos
- Refatoração do `globals.css`.
- Atualização do `DashboardLayout` para nova estrutura de navegação.
- Padronização de componentes UI (`BrutalistButton`, `BrutalistCard`, `BrutalistInput`).
- Otimização de Viewport e Metadados.
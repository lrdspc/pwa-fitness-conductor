# Diretrizes do Produto - PWA para Personal Trainers

## Estilo de Escrita
- **Tom:** Profissional, porém motivador. Use linguagem direta e encorajadora.
- **Voz:** O "Companheiro Especialista". Autoritário em fitness, mas apoiador da jornada do usuário.
- **Terminologia:** Use terminologia padrão de fitness (ex: séries, repetições, hipertrofia), mas explique conceitos complexos se necessário para iniciantes.

## Localização e Idioma
- **Idioma Principal:** Português (PT-BR).
- **Interface:** Todos os labels, botões e mensagens de erro devem estar em português.
- **Formatação:** Use formatos locais para datas (DD/MM/AAAA) e medidas (kg, cm, mm).

## Branding & Visuais
- **Estética:** Brutalista. Foco em design bruto, não polido e funcional.
- **Paleta de Cores:** Alto contraste. Cores primárias: Preto Absoluto (#000000), Branco Puro (#FFFFFF) e uma única cor de destaque de alta visibilidade (ex: Verde Neon #39FF14) para ações.
- **Tipografia:** Fontes em negrito, monoespaçadas ou sans-serif pesadas. Use tamanhos de fonte grandes para instruções principais.
- **Imagens:** Use fotografia autêntica em preto e branco de alto contraste ou ícones estilizados. Evite fotos de estoque genéricas.

## Princípios de Experiência do Usuário (UX)
- **Eficiência:** Minimize o número de toques necessários para iniciar um treino ou registrar uma série.
- **Clareza:** Cada tela deve ter uma ação primária clara.
- **Feedback:** Forneça feedback visual ou háptico imediato para cada série registrada ou exercício concluído.
- **Acessibilidade:** Garanta altos índices de contraste e alvos de toque grandes (mínimo 44x44px) para uso durante atividade física intensa.
- **Ciclo de Descanso:** O app deve gerenciar o tempo de descanso entre séries automaticamente para manter a densidade do treino.

## Especificidades de PWA
- **Interface Offline:** Indique claramente quando o app está offline e garanta que todos os dados registrados sejam enfileirados para sincronização.
- **Cache de Mídia:** Vídeos de execução dos exercícios do dia devem ser cacheados proativamente para garantir acesso sem sinal de internet.
- **Prompt de Instalação:** Acione o prompt de instalação em um momento de alto engajamento (ex: após o primeiro registro de treino bem-sucedido).

# Design — Cardápio Digital

Direção visual para uso com `/impeccable` (PROMPT 2). Tema: restaurante casual, leitura fácil no celular da mesa.

## Direção

- **Atmosfera:** quente e acolhedora, sem “dashboard SaaS”.
- **Âncora:** tipografia forte no nome do restaurante / “Cardápio”; hierarquia clara preço × nome do prato.
- **Paleta (CSS variables no app):**
  - `--color-bg`: fundo bege-escuro/âmbar suave (não creme genérico #F4F1EA puro)
  - `--color-surface`: painéis levemente mais claros
  - `--color-ink`: texto quase preto quente
  - `--color-accent`: verde-oliva / musgo (ação primária — pedir, salvar)
  - `--color-warn`: terracota só para espera longa / chamado (não como tema inteiro)
- **Tipografia:** display com personalidade para títulos (ex.: Fraunces ou semelhante via Google Fonts); corpo legível (ex.: Source Sans 3). Evitar Inter/Roboto/Arial.
- **Layout:** na mesa, barra no topo, categorias ao lado e os pratos em grade (uma coluna no celular). A fila da equipe continua escaneável (mesa + tempo + ações).
- **Motion (2–3):** fade-in do cardápio; feedback no botão “Enviar pedido”; destaque suave quando o tempo de espera passa do limiar.

## Anti-padrões (aula + Impeccable)

- Sem cards decorativos no hero; sem pills demais; sem glow roxo.
- Sem template genérico “AI purple gradient”.
- Contraste e `label` em todo form; foco visível no teclado.

## Onde aplica

Telas em `frontend/src/pages/` — revisar com `/impeccable` ao criar e antes do deploy (aula QUA).

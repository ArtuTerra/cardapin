---
name: sdd-criar-specs
description: >-
  Executa Spec-Driven Development (SDD) para o Cardápio Digital: cria/atualiza
  intent.md, spec.md, plan.md, tasks.md e docs de contexto em português.
  Use quando o usuário pedir specs, SDD, especificação, plano técnico, tasks,
  documentação de contexto, ou antes de implementar features do MVP.
---

# SDD — Criar Specs (Cardápio Digital)

Adaptação do ciclo Dominicode SDD para a disciplina (React + Vite + Tailwind + Supabase + GitHub + Vercel).

**Fonte de verdade durável:** `spec.md` → `plan.md` → `tasks.md`. Código só depois disso.

## Ciclo

`Entender → Intent (se vago) → Spec → Plan → Tasks → Implementar → Verificar → Review → Entregar`

## Quando usar

- "criar specs", "padrão SDD", "especificar", "planejar feature", "documentar contexto"
- Nova feature / módulo / tela que toca mais de um arquivo
- Antes de escrever código de uma história [SEG] ou [QUA]

**Não usar** para: bug pontual com repro claro, dúvida teórica, ou continuar feature que já tem `specs/<slug>/spec.md` (ler e executar `tasks.md`).

## Passo 0 — Nível de contexto

| Nível | Sinal | Ação |
|-------|-------|------|
| HIGH | PRD/`docs/01`–`06`/concepção com 3+ parágrafos | Draft completo das 6 seções; listar perguntas abertas no fim |
| MEDIUM | 1–2 frases com objetivo | Draft com `[PRECISA CONFIRMAR: ...]` |
| LOW | Ideia vaga | Entrevistar → `intent.md` → só depois `spec.md` |

Diga o nível em uma frase e continue.

## Passo 0.5 — Ancorar no projeto

1. Ler stack/convenções (`package.json`, pastas, `docs/`, `specs/INDEX.md`).
2. Greenfield deste curso: **React + Vite + JavaScript (sem TS) + Tailwind v4**, **Supabase (Auth, Postgres, RLS)**, **TanStack Query**, **React Router**, **`services/`**, **Vercel**, idioma **pt-BR**. Ver `docs/06_arquitetura.md`.
3. Snapshot de 1 parágrafo para o usuário.
4. Reusar decisões de `specs/INDEX.md` (Shared decisions).

## Passo 1 — Slug

`kebab-case` sob `specs/<slug>/`. Specs do MVP:

| Slug | Aula | Escopo |
|------|------|--------|
| `auth-perfis` | SEG | Login equipe/admin + `profiles` |
| `crud-itens-cardapio` | SEG | CRUD itens/preços (admin) |
| `pedido-cliente` | SEG | Cardápio público, pedido, chamar garçom |
| `fila-equipe` | QUA | Fila, tempo, ajuste qtd, status, chamados |

## Passo 1.5 — `intent.md` (só LOW / follow-up)

Template: `templates/intent.md`. Problema antes da solução. Aceite explícito → `status: accepted`.

## Passo 2 — `spec.md` (6 seções)

Template: `templates/spec.md`. Ordem fixa:

1. **Visão** — 1–2 frases
2. **Usuários** — `Usuário [papel]: ação1, ação2, ação3`
3. **Funcionalidades** — sempre "O usuário pode..." / "O sistema..."
4. **Fluxos** — 3–5; **cada um com caminho de erro**
5. **Arquitetura** — alinhar ao stack do curso (não reinventar)
6. **NFRs** — performance, segurança (RLS), escala aula, idioma pt-BR

Parar para confirmação **exceto** se o usuário pediu "já execute / criar todas".

## Passo 3 — `plan.md`

Template: `templates/plan.md`. Fechar: stack, modelo, contratos (componentes/tabelas Supabase), riscos, ordem de build, estratégia (passo a passo vs loop).

Runner padrão do curso: **Vitest**. E2E opcional (Playwright) só se couber.

## Passo 4 — `tasks.md`

Template: `templates/tasks.md`. Ordem TDD: ⚙️ → 🔴 → 🟢 → 🔵 → 🔗.

Cada task: `TASK-XX`, Criterion, Files, Verify, Done when, Evidence.

No fim: **Coverage matrix** sem órfãos (§3 → plan → tasks).

Atualizar `specs/INDEX.md` (template: `templates/specs-index.md`).

## Docs de contexto do projeto

Além das specs, manter em `docs/`:

| Arquivo | Conteúdo |
|---------|----------|
| `01_visao.md` | Problema, público, fora de escopo |
| `02_funcionalidades.md` | Histórias [SEG]/[QUA] |
| `03_modelo_dados.md` | Entidades, tipos PG, ER Mermaid |
| `04_permissoes.md` | Matriz entidade × ação × perfil + RLS |
| `05_telas_rotas.md` | Públicas / login / admin |
| `06_arquitetura.md` | Pastas, stack, fluxos de dados |
| `CONTEXTO.md` | Índice dos docs acima |

Estrutura raiz: `docs/`, `specs/`, `frontend/`, `database/`, `README.md`.

## Regras

- Responder em **pt-BR**, linguagem simples, explicar o porquê.
- Escopo de **2 aulas**: 2 perfis (`admin`, `usuario`); 3–5 entidades incl. `profiles`; 1–2 CRUDs; ≥1 relação 1:N.
- Não escrever código de produto até o usuário pedir implementação de uma task.
- Se a task revelar buraco na spec: atualizar `spec.md` → `plan.md` → `tasks.md` antes do código.
- `specs/**/.work/` é rascunho — incluir no `.gitignore`.

## Hand-off

Ao terminar specs:

1. Listar pastas/arquivos criados
2. Apontar `specs/INDEX.md`
3. Oferecer: executar `TASK-XX` passo a passo **ou** loop até verificar

## Templates

- [intent.md](templates/intent.md)
- [spec.md](templates/spec.md)
- [plan.md](templates/plan.md)
- [tasks.md](templates/tasks.md)
- [specs-index.md](templates/specs-index.md)

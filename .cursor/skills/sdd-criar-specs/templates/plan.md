# Technical Plan — [Nome da feature]

> Derivado de `spec.md`. Se a spec mudar, reescrever este arquivo.

---

## 1. Final stack

- **Frontend:** React + Vite + Tailwind — stack da disciplina
- **Backend / API:** Supabase client (`@supabase/supabase-js`) — Auth + Postgres sem backend próprio
- **Database:** PostgreSQL no Supabase — RLS nativo
- **Authentication:** Supabase Auth + tabela `profiles` — 2 perfis (`admin`, `usuario`)
- **Hosting:** Vercel — deploy simples do Vite
- **Test runner (unit):** Vitest — padrão Node/TS do curso
- **Test runner (E2E):** nenhum no MVP (manual nas aulas) — ou Playwright se sobrar tempo
- **CI:** GitHub Actions opcional / nenhum no MVP

### Discarded stacks

- **Next.js:** descartado — curso fixou Vite SPA
- **Firebase:** descartado — curso usa Supabase + RLS SQL

---

## 2. Data model

- **[Entidade]** — campos: [...]. Relação: [...].

---

## 3. Contracts (API or components)

**Supabase / tabelas:**
- `from('...')` — [o que faz]

**Frontend / components:**
- `<Nome>` — [responsabilidade]

---

## 4. External dependencies

- **@supabase/supabase-js** — Auth e queries. Fallback: mensagem de erro + retry.
- **@tanstack/react-query** — cache/loading/erro. Fallback: estado local de loading.

---

## 5. Technical risks and mitigations

- **Risk:** [...]. **Mitigation:** [...].

---

## 6. Build order

1. **[...]** — primeiro porque [...].
2. **[...]** — segundo porque [...].

---

## 7. Execution strategy

- [ ] **Passo a passo:** usuário pede `TASK-XX`
- [ ] **Loop autônomo:** agente executa até Verify PASS

---

## 8. Definition of done for the plan

- [ ] Toda feature §3 mapeia a entidade ou contrato
- [ ] Todo risco tem mitigação
- [ ] Ordem de build sem ciclos
- [ ] Runner definido (Vitest) ou no-TDD registrado com data
- [ ] Estratégia de execução escolhida
- [ ] Stack alinhada ao curso
- [ ] Usuário confirmou (ou pediu execução direta)

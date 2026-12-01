# HANDOFF — Cardápio Digital

> Cole este arquivo (ou diga: *leia `docs/HANDOFF.md` e continue*) ao reabrir o agente.  
> Última atualização: **2026-11-30** · Autor da sessão: Arthur + agente · Status: **scaffold do frontend pronto; aguarda OK**

---

## 1. Objetivo do projeto

MVP de **cardápio digital com pedidos** (React + Vite + Tailwind + Supabase + GitHub + Vercel) para 2 aulas de Front-end (SI).

- Cliente na mesa **sem login**: vê cardápio, pede, chama garçom  
- Equipe (`usuario`): fila com tempo, ajusta qtd, marca atendido  
- Admin: CRUD de itens/preços  

Fora de escopo: PWA, pagamento, entregas, avaliações, relatórios.

---

## 2. Como o agente deve trabalhar

1. Ler **nesta ordem**: este handoff → `docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md` → `docs/CONTEXTO.md` → `specs/INDEX.md`.  
2. Responder em **português do Brasil**.  
3. **Uma etapa por vez**; ao fim: o que fez, conceito da disciplina, como testar, commit sugerido → **esperar "OK"**.  
4. Na dúvida de regra de negócio: **perguntar**, não inventar. Código simples, explicável pelo aluno.  
5. Stack do PROMPT 2: **não trocar sem perguntar**.

### Skills do projeto

| Skill | Onde | Uso |
|-------|------|-----|
| SDD criar specs | `.cursor/skills/sdd-criar-specs/` | Specs / documentação |
| Impeccable | `.agents/skills/impeccable/` | Qualidade visual das telas (aula QUA) |

Direção visual: `docs/design.md`.

---

## 3. Stack obrigatória (PROMPT 2)

| Item | Valor |
|------|--------|
| Linguagem | **JavaScript** (sem TypeScript) |
| UI | React + Vite + Tailwind **v4** (`@tailwindcss/vite`) |
| Rotas | `react-router-dom` → `RotaPrivada`, `RotaAdmin`, layout `Outlet`, 404 |
| Dados remotos | TanStack Query (`retry: 1`, `invalidateQueries` após mutate) |
| Acesso Supabase | só em `services/` (`if (error) throw error`) |
| Auth | `AuthContext` + `onAuthStateChange` com cleanup |
| Env | `VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY` (nunca `service_role`) |
| Perfis | `profiles.role`: `admin` \| `usuario` (cadastro nasce `usuario`) |
| RLS | `is_admin()` SECURITY DEFINER; RLS em todas as tabelas |
| Deploy | Vercel Root = `frontend` + `vercel.json` rewrite SPA |
| Proibido | Redux, lib de componentes pronta, axios, backend próprio |

Windows + terminal VS Code/Cursor.

---

## 4. O que JÁ está pronto

### Documentação

- [x] Concepção (PROMPT 1) → `docs/01`–`06`, `docs/CONTEXTO.md`  
- [x] Specs SDD (4 features) em `specs/*/intent|spec|plan|tasks.md` + `specs/INDEX.md`  
- [x] Skill SDD do projeto  
- [x] PROMPT 2 alinhado nos docs principais (`role`, JS, `services/`, publishable key)  
- [x] `docs/design.md` (direção Impeccable)  
- [x] Impeccable instalado  

### Banco

- [x] `database/schema.sql` **gerado e explicado ao Arthur**  
- [ ] **Arthur ainda NÃO confirmou execução** no SQL Editor do Supabase  
- [ ] Confirm email ainda não verificado como OFF no projeto Supabase  
- [ ] Admin ainda não promovido (só depois do 1º cadastro no app)

### Frontend / Git / Deploy

- [x] App Vite scaffoldado em `frontend/`: JavaScript, Tailwind v4 (`@tailwindcss/vite`), pastas `components/ pages/ contexts/ services/ routes/`, `App.jsx`, `main.jsx`, `.env.example`  
- [ ] Auth, rotas, layout e 404 **ainda não** (próxima micro-etapa, depois do OK)  
- [ ] CRUD, fila, Impeccable, `vercel.json` e env na Vercel ainda não  
- [ ] `.gitignore` cobre `node_modules`, `dist` e `.env`  

---

## 5. Onde paramos (cursor exato)

**Última etapa concluída:** scaffold do frontend (itens 3 e 4 abaixo). **Parar e esperar o OK do Arthur.**  
**Schema no Supabase:** ainda **não confirmado** (o agente de nuvem não pergunta no meio da etapa).

Itens desta micro-etapa:

1. Confirmar se o `schema.sql` já foi rodado no Supabase — **pendente; Arthur confirma no OK.**  
2. Se ainda não: Confirm email OFF + promoção admin depois do 1º user — **lembrar de novo no relatório.**  
3. Scaffold Vite **JS** em `frontend/` + Tailwind v4 + pastas — **feito.**  
4. `.env.example` com as duas vars `VITE_` — **feito.**  
5. Auth/rotas/layout **não** entram neste passo. CRUD e fila também não.

**Próxima micro-etapa (só depois do OK):** base de auth, rotas e layout (`AuthContext`, `services/`, `RotaPrivada`, `RotaAdmin`, `Outlet`, 404). Uma etapa por vez.

Ordem das aulas (PROMPT 2):

- **SEG:** banco, auth, rotas e layout  
- **QUA:** CRUD, estados Loading/Erro/Vazio/Sucesso, Impeccable, GitHub, Vercel  

---

## 6. Domínio (resumo rápido)

| Tabela | Papel |
|--------|--------|
| `profiles` | `id`, `nome`, `role`; trigger no signup; role imutável pelo cliente |
| `itens_cardapio` | CRUD admin; anon só `ativo = true` |
| `pedidos` | mesa + status pendente/atendido |
| `itens_pedido` | 1:N; `quantidade` ajustável; `preco_unitario` histórico |
| `chamados` | chamar garçom |

Rotas previstas: `/mesa/:mesa`, `/login`, `/equipe`, `/equipe/chamados`, `/admin/itens`, 404.  
Detalhe: `docs/05_telas_rotas.md`, `docs/04_permissoes.md`.

---

## 7. Specs e ordem de implementação

| Ordem | Slug | Aula | Status tasks |
|-------|------|------|----------------|
| 1 | `auth-perfis` | SEG | not started (plan já alinhado ao PROMPT 2) |
| 2 | `crud-itens-cardapio` | SEG/QUA | not started — alguns paths ainda citam `.tsx`/Vitest (atualizar ao implementar) |
| 3 | `pedido-cliente` | SEG | not started — idem drift TS |
| 4 | `fila-equipe` | QUA | not started — idem drift TS |

**Nota de drift:** specs antigas ainda podem falar `perfil`, TypeScript, Vitest ou `ProtectedRoute`. **Fonte da verdade = PROMPT 2 + este handoff + `docs/03`–`06`.** Ao tocar uma feature, alinhe o `tasks.md` para `.jsx` / `RotaPrivada` / `services/`.

---

## 8. Prompt de retomada (copiar e colar)

```text
Continue o Cardápio Digital a partir de docs/HANDOFF.md.
Leia também docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md e specs/INDEX.md.
Respeite: uma etapa por vez, JS sem TS, Tailwind v4, services/, role em profiles, esperar meu OK.
Próximo: com meu OK, base de auth/rotas/layout (AuthContext, services/, RotaPrivada, RotaAdmin, Outlet, 404). O schema.sql no Supabase segue sem confirmação.
```

---

## 9. Checklist rápido ao retomar

- [x] Li HANDOFF + PROMPT 2  
- [ ] Schema já aplicado no Supabase? (sim/não — Arthur ainda não confirmou)  
- [x] Scaffold `frontend/` JS + Tailwind v4  
- [ ] AuthContext + services + RotaPrivada/RotaAdmin + layout/404  
- [ ] Só então: CRUD / mesa / fila  
- [ ] Impeccable nas telas na QUA  
- [ ] `vercel.json` rewrite + env na Vercel  

---

*Arquivo de handoff — atualize a data e a seção 4/5 quando avançar uma etapa.*

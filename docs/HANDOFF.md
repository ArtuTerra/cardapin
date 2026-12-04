# HANDOFF — Cardápio Digital

> Cole este arquivo (ou diga: *leia `docs/HANDOFF.md` e continue*) ao reabrir o agente.  
> Última atualização: **2026-12-04** · Autor: Arthur + agente · Status: **Demo no Cloudflare Workers (`cardapin-v1`, root `/frontend`). SPA via `wrangler.jsonc` (`not_found_handling: single-page-application`). Sem `public/_redirects` — esse arquivo gerava loop infinito (código 100324).**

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
3. **Uma etapa por vez**; ao fim: o que fez, conceito da disciplina, como testar, commit sugerido → **esperar "OK"** (exceto se Arthur pedir modo auto / paralelizar).  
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
| RLS | `is_admin()` SECURITY DEFINER; RLS em **todas** as tabelas |
| Deploy | Cloudflare Workers `cardapin-v1`, root `/frontend`. Build `npm run build`, deploy `npx wrangler deploy`. SPA em `wrangler.jsonc`. `vercel.json` fica para a aula. |
| Proibido | Redux, lib de componentes pronta, axios, backend próprio |

Windows + terminal VS Code/Cursor.

---

## 4. Branch e PR atuais (ler primeiro)

| Item | Valor |
|------|--------|
| Branch desta etapa | **`cursor/workers-spa-2bce`** |
| Base | `main` |
| PR #7 | **mergeada** (squash) — env `VITE_` e fila |
| Host | Cloudflare Workers Builds, worker **`cardapin-v1`**, root **`/frontend`** |
| PR #6 | **mergeada** em `main` (login, mesa, fila, CRUD) |
| PRs antigas | #2–#5 **fechadas** (conteúdo já estava na integração da #6) |

Branches de feature que alimentaram a integração (já no histórico):

- `cursor/auth-rotas-layout-aa6b` — sessão, rotas, layout, stubs iniciais, deps, `vercel.json`  
- `cursor/pedido-mesa-aa6b` — cardápio / carrinho / pedido / chamado  
- `cursor/fila-equipe-aa6b` — fila + chamados da equipe  
- `cursor/crud-itens-aa6b` — CRUD admin  
- `cursor/alinhar-specs-aula-aa6b` — specs/handoff alinhados ao documento da aula  

Checkout local:

```bash
git fetch origin
git checkout cursor/workers-spa-2bce
cd frontend
npm install
cp .env.example .env
# preencher VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY
# projeto: twfpgjxtkpwhzfbsmwaf. O .env não vai no Git — em outra máquina, copie o arquivo à mão ou preencha de novo. Nunca use service_role.
npm run dev
```

O Vite imprime a URL no terminal. `npm run build` é a verificação desta etapa.

---

## 5. O que JÁ está pronto

### Documentação

- [x] Concepção (PROMPT 1) → `docs/01`–`06`, `docs/CONTEXTO.md`  
- [x] Specs SDD (4 features) + `specs/INDEX.md`  
- [x] `docs/PROMPT_2_*.md`, `docs/design.md`, skill SDD, Impeccable instalado  
- [x] Documento orientador conferido em **2026-12-02**: `docs/Documento_Orientador_Aulas_Praticas_Segunda_Quarta.html`  
- [x] Specs alinhadas: JS `.jsx`, `services/`, `profiles.role`, `RotaPrivada`/`RotaAdmin`, estado **vazio**, verificação manual (sem Vitest obrigatório)

O HTML da aula é o **método** (ideia → deploy). O app de referência continua o **Cardápio Digital**. Nenhuma entidade nova. RLS em todas as tabelas (PROMPT 2), mesmo o HTML genérico dizer “RLS quando necessário”.

### Banco

- [x] `database/schema.sql` gerado (profiles, itens_cardapio, pedidos, itens_pedido, chamados, RLS, seed de cardápio)  
- [x] O arquivo roda inteiro, numa execução só, num projeto limpo: `public.profiles` é criada antes de `public.is_admin()` (a função `LANGUAGE sql` lê a tabela na criação). Pode rodar de novo no banco que já existe.  
- [x] `GRANT` de `anon` e `authenticated` está no `schema.sql` (USAGE no schema, DML nas tabelas, EXECUTE em `is_admin()`), depois das tabelas e da função. O RLS continua restringindo o acesso; nenhuma policy foi afrouxada.  
- [x] Schema executado no projeto `twfpgjxtkpwhzfbsmwaf` (tabelas + seed). O `GRANT` que estava só no banco vivo (SQL Editor, 2026-12-02) agora também está no arquivo.  
- [x] Confirm email OFF (`mailer_autoconfirm=true`)  
- [x] 1º admin: Arthur Terra (`profiles.role = admin`), conferido na UI  

### Frontend (código na integração)

- [x] Vite JS + Tailwind v4 + pastas do PROMPT 2  
- [x] `.env.example` com as duas `VITE_`  
- [x] `services/supabase.js` (`exigirSupabase`, só chave pública)  
- [x] Auth: `services/auth.js` + `contexts/AuthContext.jsx` + `LoginPage`  
- [x] `RotaPrivada`, `RotaAdmin`, `LayoutEquipe`, `NaoEncontrada`, `App.jsx` rotas  
- [x] Mesa: `MesaPage`, `MesaConfirmadaPage`, `ItemCardapio`, `Carrinho` + services `cardapio` / `pedidosCliente` / `chamados`  
- [x] Fila: `EquipePage`, `ChamadosPage`, `CartaoPedido`, `CartaoChamado` + `services/fila.js`  
- [x] CRUD: `AdminItensPage`, `AdminItemFormPage`, `FormItem` + `services/itens.js`  
- [x] TanStack Query (`retry: 1`), `vercel.json` rewrite SPA  
- [x] Tokens visuais iniciais (Fraunces / Source Sans 3, cores do `design.md`)  

### Git / Deploy

- [x] `.gitignore` cobre `node_modules`, `dist`, `.env`  
- [x] `frontend/vercel.json` reescreve o SPA se o host for a Vercel  
- [x] `frontend/wrangler.jsonc` — worker `cardapin-v1`, assets em `./dist`, `not_found_handling: single-page-application` (sem script `main`)  
- [x] `frontend/public/_redirects` **removido** — no Workers Builds ele entra em loop (código 100324)  
- [x] `frontend/.env.example` só tem `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (públicas, no build)  
- [x] Código do app não aponta para um host local  
- [ ] Conta do host, as duas `VITE_` no painel e Site URL / Redirect URLs no Auth — **o dono faz na mão**  
- [ ] Passada Impeccable fina nas telas (aula QUA) — **depois, não bloqueia o demo**

### Mapa de arquivos do app

```text
frontend/src/
  App.jsx  main.jsx  index.css
  contexts/AuthContext.jsx
  routes/RotaPrivada.jsx  RotaAdmin.jsx
  services/
    supabase.js  auth.js  itens.js
    cardapio.js  pedidosCliente.js  chamados.js  fila.js
  pages/
    LoginPage.jsx  NaoEncontrada.jsx
    MesaPage.jsx  MesaConfirmadaPage.jsx
    EquipePage.jsx  ChamadosPage.jsx
    AdminItensPage.jsx  AdminItemFormPage.jsx
  components/
    LayoutEquipe.jsx  EstadoRemoto.jsx
    ItemCardapio.jsx  Carrinho.jsx  FormItem.jsx
    CartaoPedido.jsx  CartaoChamado.jsx
```

Rotas: `/` → `/mesa/1` · `/mesa/:mesa` · `/mesa/:mesa/confirmado` · `/login` · `/equipe` · `/equipe/chamados` · `/admin/itens` · `/admin/itens/novo` · `/admin/itens/:id` · `*`.

---

## 6. Onde paramos (cursor exato)

**Última entrega de produto:** smoke test manual no dev server com a sessão admin de Arthur Terra (2026-12-02).

Passou: mesa 1 pediu 1 X-Burguer → confirmação; chamado do garçom; fila mostrou o pedido, quantidade foi para 2 e “Marcar atendido” esvaziou a fila; chamado atendido; CRUD criou “Água”, editou preço para R$ 4,50, desativou (anon deixou de ver) e excluiu. A mesa voltou aos 3 itens do seed. 404 em `/nao-existe`. Ficou no banco só o pedido e o chamado já atendidos da mesa 1.

**Nesta etapa (2026-12-04):** o demo está no Cloudflare Workers Builds (worker `cardapin-v1`, root `/frontend`). O fallback de SPA é o `wrangler.jsonc`. O `public/_redirects` saiu porque o Workers acusava loop infinito (código 100324).

**RLS do cliente (anon):** as policies de INSERT em `pedidos`, `itens_pedido` e `chamados` já estão certas no `schema.sql` desde 2026-11-30 (`WITH CHECK (true)` para anon; SELECT só `authenticated`). O commit que reordenou `profiles` / `is_admin` não mudou essas policies. Não rode o `schema.sql` inteiro de novo. Se o banco ficou para trás, rode só `database/migrations/20261204_rls_insert_cliente.sql`. O erro no ar também vinha do `.insert().select()`: sem SELECT para anon, o RETURNING recusa a linha. O client não usa mais RETURNING. Não há trigger de pedido que grave chamado.

Build e deploy, a partir de `frontend`:

```bash
npm run build
npx wrangler deploy
```

**No painel, conferir:**

1. Workers Builds: root `/frontend`, build `npm run build`. As duas `VITE_` entram antes do build.
2. No Auth do Supabase, Site URL e Redirect URLs = origem publicada (`https`), não um endereço de desenvolvimento.
3. Confirm email continua desligado.

**Depois do demo (não bloqueia):**

- Polish visual com Impeccable (`docs/design.md`).
- Os `[ ]` dos `tasks.md` continuam checklist de aula; o código e o smoke test é que valem.

**Não inventar** regra de negócio nova. Fonte da verdade: PROMPT 2 + este handoff + `docs/03`–`06`.

Ordem das aulas:

- **SEG:** banco, auth, rotas, layout, mesa/pedido, base CRUD  
- **QUA:** estados Loading/Erro/Vazio/Sucesso revisados, Impeccable, GitHub, Vercel  

---

## 7. Domínio (resumo)

| Tabela | Papel |
|--------|--------|
| `profiles` | `id`, `nome`, `role`; trigger no signup; role imutável pelo cliente |
| `itens_cardapio` | CRUD admin; anon só `ativo = true` |
| `pedidos` | mesa + status `pendente`/`atendido` |
| `itens_pedido` | 1:N; `quantidade` ajustável; `preco_unitario` histórico |
| `chamados` | chamar garçom |

Detalhe: `docs/03_modelo_dados.md`, `docs/04_permissoes.md`, `docs/05_telas_rotas.md`.

---

## 8. Specs

| Ordem | Slug | Aula | Código na integração |
|-------|------|------|----------------------|
| 1 | `auth-perfis` | SEG | implementado (`specs/INDEX.md`) |
| 2 | `crud-itens-cardapio` | SEG/QUA | implementado |
| 3 | `pedido-cliente` | SEG | implementado |
| 4 | `fila-equipe` | QUA | implementado; save de quantidade reverte o campo se falhar |

Smoke test com Supabase real passou em 2026-12-02. Os `[ ]` dos `tasks.md` continuam como checklist didático; não foram marcados nesta etapa.

---

## 9. Prompt de retomada (copiar e colar)

```text
Continue o Cardápio Digital a partir de docs/HANDOFF.md.
Branch: cursor/workers-spa-2bce (base main; PR #7 já mergeada em squash).
Leia também docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md e specs/INDEX.md.
Respeite: JS sem TS, Tailwind v4, services/, profiles.role, RotaPrivada/RotaAdmin.
O demo sobe no Cloudflare Workers (worker cardapin-v1, root /frontend). SPA: frontend/wrangler.jsonc com not_found_handling single-page-application. Não recriar public/_redirects. Em frontend: npm run build e depois npx wrangler deploy. .env.example só tem as duas VITE_. Impeccable fica depois. Uma etapa por vez; esperar meu OK, salvo se eu pedir modo auto. O .env local não está no Git.
```

---

## 10. Checklist rápido ao retomar

- [x] Li HANDOFF + PROMPT 2  
- [x] Documento orientador conferido (método ideia → deploy; app = Cardápio Digital)  
- [x] Specs alinhadas (JS, services, role, rotas, estado vazio)  
- [x] Código MVP no `main` (PR #6 e #7) e SPA do Workers em `cursor/workers-spa-2bce`  
- [x] Schema aplicado no Supabase (`twfpgjxtkpwhzfbsmwaf`) + `GRANT` no `schema.sql`  
- [x] Confirm email OFF + admin Arthur Terra  
- [x] `.env` local preenchido (não vai no Git)  
- [x] Smoke test mesa / login / equipe / admin (2026-12-02)  
- [x] `wrangler.jsonc` (Workers, SPA) + `.env.example` só com as duas `VITE_`; sem `public/_redirects`  
- [x] Host: Cloudflare Workers Builds, worker `cardapin-v1`, root `/frontend` (`npm run build`, `npx wrangler deploy`)  
- [ ] Site URL e Redirect URLs do Auth = origem publicada  
- [ ] Impeccable nas telas (QUA, depois do demo)  

---

*Arquivo de handoff — atualize a data e as seções 4–6 e 10 quando avançar uma etapa.*

# HANDOFF — Cardápio Digital

> Cole este arquivo (ou diga: *leia `docs/HANDOFF.md` e continue*) ao reabrir o agente.  
> Última atualização: **2026-12-02 (21:00 America/Sao_Paulo)** · Autor: Arthur + agente · Status: **código do MVP integrado; falta validar no Supabase + polish QUA + deploy**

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
| Deploy | Vercel Root = `frontend` + `vercel.json` rewrite SPA |
| Proibido | Redux, lib de componentes pronta, axios, backend próprio |

Windows + terminal VS Code/Cursor.

---

## 4. Branch e PR atuais (ler primeiro)

| Item | Valor |
|------|--------|
| Branch para testar | **`cursor/integracao-aula-aa6b`** |
| Base | `main` |
| PR única aberta | https://github.com/ArtuTerra/cardapin/pull/6 |
| PRs antigas | #2–#5 **fechadas** (conteúdo já mergeado nesta integração) |

Branches de feature que alimentaram a integração (já no histórico):

- `cursor/auth-rotas-layout-aa6b` — sessão, rotas, layout, stubs iniciais, deps, `vercel.json`  
- `cursor/pedido-mesa-aa6b` — cardápio / carrinho / pedido / chamado  
- `cursor/fila-equipe-aa6b` — fila + chamados da equipe  
- `cursor/crud-itens-aa6b` — CRUD admin  
- `cursor/alinhar-specs-aula-aa6b` — specs/handoff alinhados ao documento da aula  

Checkout local:

```bash
git fetch origin
git checkout cursor/integracao-aula-aa6b
cd frontend
npm install
cp .env.example .env
# preencher VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

`npm run build` já passou nesta branch.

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
- [ ] **Arthur ainda NÃO confirmou** execução no SQL Editor do Supabase  
- [ ] Confirm email OFF (Auth → Email) — **manual**  
- [ ] Promoção do 1º admin via SQL — **manual**, depois do 1º cadastro:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'seu-email@exemplo.com'
);
```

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
- [x] `frontend/vercel.json` presente  
- [ ] Conta Vercel / env no painel / domínio no Auth do Supabase — **ainda não**  
- [ ] Passada Impeccable fina nas telas (aula QUA) — **ainda não**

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

**Última entrega:** branch `cursor/integracao-aula-aa6b` com o MVP de código unificado + PR #6 aberta contra `main`.

**O que falta para o app “de verdade” no projeto do Arthur:**

1. Confirmar se `database/schema.sql` já rodou no Supabase.  
2. Confirm email **OFF**.  
3. `.env` local com URL + publishable key.  
4. 1º cadastro no `/login` → promover admin no SQL.  
5. Smoke test: mesa → pedido → fila → chamado → CRUD.  
6. (QUA) Impeccable / polish visual, GitHub limpo, deploy Vercel + redirect URLs no Auth.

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
| 1 | `auth-perfis` | SEG | implementado |
| 2 | `crud-itens-cardapio` | SEG/QUA | implementado |
| 3 | `pedido-cliente` | SEG | implementado |
| 4 | `fila-equipe` | QUA | implementado |

Tasks dos `tasks.md` podem ainda aparecer parcialmente abertas (checklist didático); o código correspondente **já está** na branch de integração. Ao retomar, marque evidence / `[x]` só depois de smoke test com Supabase real.

---

## 9. Prompt de retomada (copiar e colar)

```text
Continue o Cardápio Digital a partir de docs/HANDOFF.md.
Branch: cursor/integracao-aula-aa6b (PR https://github.com/ArtuTerra/cardapin/pull/6).
Leia também docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md e specs/INDEX.md.
Respeite: JS sem TS, Tailwind v4, services/, profiles.role, RotaPrivada/RotaAdmin.
Código do MVP já está integrado. Próximo: confirmar schema.sql no Supabase + Confirm email OFF + .env + promoção admin + smoke test das rotas. Depois (QUA): Impeccable e deploy Vercel. Uma etapa por vez; esperar meu OK, salvo se eu pedir modo auto.
```

---

## 10. Checklist rápido ao retomar

- [x] Li HANDOFF + PROMPT 2  
- [x] Documento orientador conferido (método ideia → deploy; app = Cardápio Digital)  
- [x] Specs alinhadas (JS, services, role, rotas, estado vazio)  
- [x] Código MVP na `cursor/integracao-aula-aa6b`  
- [ ] Schema aplicado no Supabase? (Arthur confirma)  
- [ ] Confirm email OFF + promoção do admin  
- [ ] `.env` local preenchido  
- [ ] Smoke test mesa / login / equipe / admin  
- [ ] Impeccable nas telas (QUA)  
- [ ] Deploy Vercel (Root `frontend`, env `VITE_`, rewrite já no `vercel.json`) + Site URL / Redirect no Auth  

---

*Arquivo de handoff — atualize a data e as seções 4–6 e 10 quando avançar uma etapa.*

# HANDOFF — Cardápio Digital

> Cole este arquivo (ou diga: *leia `docs/HANDOFF.md` e continue*) ao reabrir o agente.  
> Última atualização: **2026-12-02** · Autor da sessão: Arthur + agente · Status: **documento da aula conferido; specs alinhadas; implementação em branches separadas**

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
- [x] Documento orientador conferido em **2026-12-02** (`docs/Documento_Orientador_Aulas_Praticas_Segunda_Quarta.html`)

O documento da aula é o método: ideia → problema → usuários → perfis → entidades → relacionamentos → permissões → arquitetura → implementação → testes → versionamento → deploy. O app de referência continua o Cardápio Digital. Nenhuma entidade nova.

Lacuna encontrada nessa conferência: estado **vazio** pouco explícito na seção 3 de `crud-itens-cardapio`, `pedido-cliente` e `fila-equipe`, e tasks antigas em TypeScript. Corrigido neste alinhamento (uma frase de vazio por módulo; tasks em `.jsx`/`.js`, `RotaPrivada`/`RotaAdmin`, `services/`, `profiles.role`, verificação manual com `npm run build` + fluxo no navegador). RLS em todas as tabelas permanece (PROMPT 2), mesmo o HTML genérico dizer "RLS quando necessário".

### Banco

- [x] `database/schema.sql` **gerado e explicado ao Arthur**  
- [ ] **Arthur ainda NÃO confirmou execução** no SQL Editor do Supabase  
- [ ] Confirm email OFF continua **manual** no projeto Supabase  
- [ ] Promoção do admin continua **manual** (só depois do 1º cadastro no app)

### Frontend / Git / Deploy

- [x] App Vite scaffoldado em `frontend/`: JavaScript, Tailwind v4 (`@tailwindcss/vite`), pastas `components/ pages/ contexts/ services/ routes/`, `App.jsx`, `main.jsx`, `.env.example`  
- [ ] Auth/rotas, CRUD, mesa e fila: implementação **em andamento em branches separadas**. Neste branch a documentação é que foi alinhada.  
- [ ] `vercel.json` entra com o frontend (rewrite SPA). A publicação na Vercel depende da conta do Arthur.  
- [x] `.gitignore` cobre `node_modules`, `dist` e `.env`  

---

## 5. Onde paramos (cursor exato)

**Conferência de 2026-12-02:** o documento orientador foi lido. Ele é o método da disciplina (ideia → deploy). O app de referência continua o Cardápio Digital. Nenhuma entidade nova.

**Lacuna que esta conferência fechou na documentação:** estado vazio pouco explícito nas specs de CRUD, pedido e fila, e tasks antigas em TypeScript. RLS em todas as tabelas permanece, como manda o PROMPT 2, mesmo o HTML genérico dizer "RLS quando necessário".

**Schema no Supabase:** ainda **não confirmado** pelo Arthur. Confirm email OFF e a promoção do admin continuam manuais.

**Implementação:** em andamento em branches separadas (auth/rotas, crud, mesa, fila). Este branch só alinha a documentação. A TASK-01 de `auth-perfis` segue feita porque o scaffold já passou no `npm run build`; o restante das tasks continua aberto.

**Deploy:** `vercel.json` entra com o frontend. A publicação na Vercel depende da conta do Arthur.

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
| 1 | `auth-perfis` | SEG | TASK-01 feita (scaffold); demais abertas. Tasks em `.jsx`, `RotaPrivada` / `RotaAdmin`, `services/`, `profiles.role` |
| 2 | `crud-itens-cardapio` | SEG/QUA | not started neste branch — tasks alinhadas (JS, `services/`, verificação manual, estado vazio) |
| 3 | `pedido-cliente` | SEG | not started neste branch — tasks alinhadas |
| 4 | `fila-equipe` | QUA | not started neste branch — tasks alinhadas |

**Nota (2026-12-02):** os quatro `tasks.md` seguem o PROMPT 2 (JavaScript, `services/`, `profiles.role`, `RotaPrivada` / `RotaAdmin`). Verificação da aula é manual (`npm run build` + fluxo no navegador); Vitest não é obrigatório. Fonte da verdade do app = PROMPT 2 + este handoff + `docs/03`–`06`. O HTML da aula é o método, não um domínio novo.

---

## 8. Prompt de retomada (copiar e colar)

```text
Continue o Cardápio Digital a partir de docs/HANDOFF.md.
Leia também docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md e specs/INDEX.md.
Respeite: uma etapa por vez, JS sem TS, Tailwind v4, services/, role em profiles, RotaPrivada/RotaAdmin, esperar meu OK.
A implementação de auth/rotas, crud, mesa e fila segue em branches separadas. O schema.sql no Supabase segue sem confirmação do Arthur. Confirm email OFF e a promoção do admin continuam manuais. vercel.json entra com o frontend; publicar na Vercel depende da conta do Arthur.
```

---

## 9. Checklist rápido ao retomar

- [x] Li HANDOFF + PROMPT 2  
- [x] Documento orientador conferido em 2026-12-02 (método ideia → deploy; app continua o Cardápio Digital; nenhuma entidade nova)  
- [ ] Schema já aplicado no Supabase? (não — Arthur ainda não confirmou)  
- [ ] Confirm email OFF e promoção do admin (continuam manuais)  
- [x] Scaffold `frontend/` JS + Tailwind v4  
- [ ] Auth/rotas, CRUD, mesa e fila — em andamento em branches separadas; não concluídos neste branch  
- [ ] Impeccable nas telas na QUA  
- [ ] `vercel.json` entra com o frontend; a publicação na Vercel depende da conta do Arthur  

---

*Arquivo de handoff — atualize a data e a seção 4/5 quando avançar uma etapa.*

# 5. Telas e rotas

SPA React Router. Mobile-first (celular na mesa / na mão da equipe).

## Mapa

| Rota | Tela | Acesso | Spec |
|------|------|--------|------|
| `/mesa/:mesa` | Cardápio + carrinho | **Pública** | `pedido-cliente` |
| `/mesa/:mesa/confirmado` | Pedido enviado / chamar garçom | **Pública** | `pedido-cliente` |
| `/login` | Login email/senha | **Pública** (só formulário) | `auth-perfis` |
| `/equipe` | Fila de pedidos + tempo | **Login** (`usuario` ou `admin`) | `fila-equipe` |
| `/equipe/chamados` | Lista de chamados | **Login** (`usuario` ou `admin`) | `fila-equipe` |
| `/admin/itens` | Lista CRUD cardápio | **Admin** | `crud-itens-cardapio` |
| `/admin/itens/novo` | Form criar item | **Admin** | `crud-itens-cardapio` |
| `/admin/itens/:id` | Form editar item | **Admin** | `crud-itens-cardapio` |
| `/admin/categorias` | Criar, renomear, ordenar e desativar categorias | **Admin** | `crud-itens-cardapio` |
| `/admin/aparencia` | Nome, logo, faixa e cores | **Admin** | `crud-itens-cardapio` |
| `/` | Redirect | pública → `/mesa/1` (demo) ou `/login` | — |

## Proteção no front

| Camada | Comportamento |
|--------|----------------|
| Pública | Sem sessão |
| Login necessário | Sem sessão → `/login`; com sessão `usuario`/`admin` → ok |
| Só admin | `role !== 'admin'` → redirect `/equipe` (via `RotaAdmin`) |

O front **espelha** o RLS; não substitui.

## Navegação sugerida

- Cliente: só fluxo da mesa (sem menu de equipe).
- Equipe: abas **Pedidos** | **Chamados** + sair.
- Admin: link **Cardápio** além das abas da equipe (admin também vê a fila).

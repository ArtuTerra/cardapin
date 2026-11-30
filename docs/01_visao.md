# 1. Visão

## Problema (uma frase)

No restaurante, o cliente depende do garçom para ver o cardápio e pedir, e a equipe não enxerga com clareza há quanto tempo cada mesa espera — o que gera demora, esquecimento e cliente sem resposta.

## Solução (MVP)

Aplicação web no celular da mesa: o cliente vê o cardápio, monta e envia o pedido e pode chamar o garçom. A equipe acompanha a fila com tempo de espera, ajusta quantidades e marca como atendido. O admin mantém itens e preços.

## Público

| Quem | Login? | Papel no sistema |
|------|--------|------------------|
| Cliente na mesa | Não | Acesso público por mesa |
| Equipe (garçom/cozinha) | Sim | Perfil `usuario` |
| Administrador | Sim | Perfil `admin` |

## Fora do escopo (evolução futura)

- Módulo de entregas
- PWA instalável
- Pagamento online
- Avaliações
- Relatórios de vendas

## Por quê este recorte

Cabe em **duas aulas**, usa o que a turma já sabe (Router, Context, Query, formulários) e força Auth + RLS no Supabase sem inflar o domínio.

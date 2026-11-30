# 2. Funcionalidades

Histórias no formato *Como [perfil], quero [ação], para [benefício]*.

| # | História | Aula | Spec |
|---|----------|------|------|
| 1 | Como **cliente**, quero ver o cardápio da mesa com nome, descrição e preço, para decidir sem esperar o garçom. | [SEG] | `pedido-cliente` |
| 2 | Como **cliente**, quero montar um pedido (itens + quantidades) e enviá-lo, para a equipe receber na hora. | [SEG] | `pedido-cliente` |
| 3 | Como **cliente**, quero chamar o garçom pela tela, para pedir ajuda sem gritar. | [SEG] | `pedido-cliente` |
| 4 | Como **admin**, quero login e CRUD de itens/preços do cardápio, para manter o menu atualizado. | [SEG] | `auth-perfis` + `crud-itens-cardapio` |
| 5 | Como **usuario**, quero login e ver a fila de pedidos com tempo de espera, para priorizar quem espera mais. | [QUA] | `auth-perfis` + `fila-equipe` |
| 6 | Como **usuario**, quero ajustar quantidade de um item e marcar pedido como atendido, para corrigir e liberar a fila. | [QUA] | `fila-equipe` |
| 7 | Como **usuario**, quero ver e atender chamados do garçom, para ir à mesa quando o cliente pedir. | [QUA] | `fila-equipe` |

## Perfis (somente 2)

- `admin` — gerencia cardápio
- `usuario` — equipe (garçom/cozinha)
- Cliente **não** tem perfil (rotas públicas)

## Divisão das aulas

- **SEG:** fundação Auth/profiles + cardápio público + pedido/chamado + CRUD admin
- **QUA:** fila da equipe, tempo de espera, ajuste, status e chamados

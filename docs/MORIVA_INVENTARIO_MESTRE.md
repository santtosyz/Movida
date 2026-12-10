# Moriva — inventário doméstico ampliado

Esta atualização acrescenta mais de 250 opções ao questionário e ao catálogo: utensílios pequenos, buchas, pegadores, travessas, louças, armazenamento, limpeza, lavanderia, cama/banho, ferramentas, segurança e itens opcionais para pets/crianças. O passo de utensílios tem busca para facilitar a seleção.

O checklist registra quantidade existente e quantidade necessária, com controles para ajustar unidades. Também permite adicionar itens personalizados que não estejam no catálogo e escolher o ambiente. Itens sem referência de preço começam com valor zero, evitando estimativas inventadas.

## Sincronização Supabase
A aplicação usa a tabela moriva_user_data. O projeto Supabase conectado já possui essa tabela e políticas RLS por usuário autenticado (verificado em 10/12/2026). Para uma instalação nova, aplique supabase/migrations/20261210162000_moriva_user_data.sql. Não reaplique a migration em um projeto que já registrou a tabela.

## Testes necessários após deploy
- Cadastro, confirmação de e-mail, login, recuperação de senha e logout.
- Sincronização entre dois navegadores/dispositivos.
- Preservação de dados locais existentes.
- Quantidades, status, busca e itens personalizados.
- Testes de celular e desktop.

A extração de links existente depende do endpoint /api/product-preview e pode ser bloqueada por algumas lojas. Não há garantia de extração universal. O assistente generativo ainda requer integração própria.


O catálogo foi deduplicado para evitar que um mesmo item apareça duas vezes no checklist. Os utensílios podem ser filtrados por busca no questionário; a lista também aceita itens personalizados e ambientes adicionais como Despensa, Ferramentas e Pet e crianças.

O backup pode ser restaurado pela área Meu perfil. A importação valida a estrutura do arquivo antes de substituir o planejamento atual.

A compilação também valida o fluxo de restauração de backup e o fechamento do painel de perfil.

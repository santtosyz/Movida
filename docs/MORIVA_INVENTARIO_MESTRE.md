# Moriva — inventário doméstico ampliado

Esta atualização acrescenta mais de 250 opções ao questionário e ao catálogo inicial: utensílios pequenos, buchas, pegadores, travessas, louças, armazenamento, limpeza, lavanderia, cama/banho, ferramentas, segurança e itens opcionais para pets/crianças.

O checklist registra a quantidade que já existe e a quantidade necessária, com controles para ajustar o número de unidades. O questionário continua adaptando a lista aos ambientes selecionados e aos moradores.

## Sincronização Supabase
A aplicação usa a tabela moriva_user_data. Execute supabase/migrations/0003_moriva_user_data.sql no SQL Editor do mesmo projeto Supabase conectado à Vercel. A política RLS limita cada linha ao próprio usuário autenticado.

## Testes necessários após deploy
- Cadastro, confirmação de e-mail, login, recuperação de senha e logout.
- Sincronização entre dois navegadores/dispositivos.
- Importação e preservação dos dados locais existentes.
- Quantidades e status dos itens.
- Testes de celular e desktop.

A extração de links existente depende do endpoint /api/product-preview e pode ser bloqueada por algumas lojas. Não há garantia de extração universal. O assistente generativo ainda requer integração própria.

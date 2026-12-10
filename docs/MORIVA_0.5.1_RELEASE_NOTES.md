# Moriva 0.5.1

**Tipo:** atualização corretiva e de usabilidade  
**Base:** 0.5.0

## O que mudou

- Busca do inventário agora ignora diferenças entre maiúsculas/minúsculas e acentos.
- A busca encontra correspondências tanto no nome do item quanto no ambiente.
- Filtros combináveis por situação: todos, pendentes e adquiridos.
- Filtro por ambiente, com opções geradas a partir dos itens existentes.
- Contagem de resultados em relação ao total do inventário.
- Estado vazio com ação para limpar busca e filtros.
- Controles adaptados para telas pequenas e tema escuro.
- Atualização do número da versão no aplicativo, rodapé, pacote e documentação.

## Preservação dos dados

A atualização não redefine o inventário nem substitui quantidades, estimativas, status de aquisição, produtos, orçamento ou perfil. A inclusão do catálogo continua acrescentando somente itens ainda não existentes, comparando nomes sem diferenciar acentos e maiúsculas/minúsculas.

## Verificações pendentes após deploy

- Confirmar build de produção na Vercel.
- Testar busca por nome com e sem acentos.
- Combinar situação e ambiente.
- Marcar/desmarcar itens e confirmar que os filtros refletem a alteração.
- Confirmar sincronização Supabase e importação/exportação de backup.

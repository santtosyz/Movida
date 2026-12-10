# Moriva 0.5 — catálogo doméstico ampliado

**Versão:** 0.5.0  
**Branch:** `feature/moriva-0.5-casa-completa`

## Escopo

A versão 0.5 amplia o inventário doméstico para que a lista de compras não dependa apenas de móveis grandes. O catálogo inclui consumíveis, itens de reposição, utensílios pequenos, higiene, organização, manutenção, elétrica e segurança.

## Cobertura

- Cozinha e despensa: panelas, formas, facas, utensílios de preparo e servir, louças, copos, recipientes, embalagens, limpeza de louça e alimentos básicos.
- Banheiro: higiene pessoal, papel, limpeza sanitária, acessórios, toalhas e organização.
- Quarto: cama, colchão, lençóis, fronhas, capas e protetores de travesseiro, edredom, cobertor, cortinas, iluminação e organização.
- Sala: móveis, eletrônicos, cortinas, tapetes, iluminação, cabos, pilhas e acessórios.
- Lavanderia e limpeza: sabões em pó/líquido/em barra, amaciantes, alvejantes, tira-manchas, pregadores, varais, cestos, panos, vassouras, rodos, mop, baldes, esponjas, buchas, luvas, produtos de limpeza e sacos de lixo por capacidade.
- Ferramentas e elétrica: chaves, alicates, martelo, furadeira, brocas, parafusos, pregos, buchas de parede, extensões por comprimento, adaptadores, filtros de linha, lâmpadas, pilhas e itens de segurança.
- Varanda, entrada, escritório, pets e crianças: mobiliário, jardinagem, capachos, cabideiros, equipamentos de trabalho, proteção e cuidados.

## Números do catálogo

O módulo lista 857 ocorrências de itens distribuídas em 20 grupos. Após normalização de nomes, são 779 nomes únicos dentro do módulo. Alguns itens aparecem em mais de um ambiente intencionalmente, como panos, lâmpadas, cabides e extensões. O catálogo base da aplicação também possui itens anteriores; a inicialização deduplica itens por nome.

## Comportamento de atualização

- Novos itens são acrescentados ao inventário de usuários existentes de acordo com os ambientes funcionais já selecionados.
- A rotina não substitui quantidades, estimativas, estado de compra, nem itens personalizados existentes.
- Os cômodos estruturais continuam independentes dos ambientes funcionais: uma kitnet com dois cômodos pode ter quarto, cozinha, sala integrada, banheiro e varanda.
- O usuário continua podendo incluir itens personalizados.

## Limite honesto

Nenhum catálogo fixo consegue prever literalmente todos os produtos, marcas, tamanhos ou hábitos de cada casa. O objetivo é entregar uma lista-base muito abrangente, com itens pequenos e recorrentes, e permitir personalização contínua. Quantidades e prioridades são sugestões iniciais e devem ser ajustadas à realidade da moradia.

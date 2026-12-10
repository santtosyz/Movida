# MOVIDA Casa — Plano definitivo e roadmap

**Decisões de produto**
- Escopo: casa e vida doméstica.
- Inteligência: proativa, com recomendações e alertas contextualizados.
- Execução: evolução integral por etapas, preservando dados e funcionalidades existentes.
- Princípio de segurança: a IA pode observar, analisar e recomendar; ações externas ou destrutivas exigem confirmação explícita.

## Visão do produto

O MOVIDA é um assistente pessoal para administrar a residência. Deve manter uma visão confiável da casa, reconhecer o que existe, identificar necessidades, organizar compras e manutenção e ajudar a priorizar o que fazer em seguida.

Perguntas que o produto deve responder:
1. O que existe em cada ambiente?
2. O que falta, está acabando, está quebrado ou precisa de manutenção?
3. O que vale comprar, substituir ou consertar?
4. Quanto custa equipar e manter a casa?
5. Qual é a próxima ação mais útil?

## Arquitetura funcional

### 1. Visão geral
Painel inicial com resumo da casa: progresso do inventário, pendências prioritárias, compras planejadas, alertas de manutenção e recomendações recentes. Mostrar apenas informação acionável, sem poluir a tela.

### 2. Minha casa
Cadastro do imóvel e dos moradores; cômodos estruturais e ambientes funcionais; ficha individual de cada ambiente; fotos; medidas; características; observações; móveis e equipamentos associados.

### 3. Inventário
Catálogo organizado por ambiente e categoria; itens existentes, necessários e opcionais; quantidade atual e quantidade ideal; estado de conservação; prioridade; custo estimado e custo real; localização dentro do ambiente; anexos e observações. Permitir itens personalizados, busca, filtros e edição em lote.

### 4. Compras
Lista de necessidades derivada do inventário; produtos salvos; loja, URL, preço, frete, prazo, variante, data da consulta e imagem; comparação de alternativas; histórico de preço quando houver fonte confiável; status (pesquisando, escolhido, comprado, entregue, devolvido). Não afirmar preço em tempo real sem consulta verificável.

### 5. Manutenção e cuidados
Ativos da casa e eletrodomésticos; tarefas recorrentes; periodicidade; última e próxima execução; instruções; garantias, notas fiscais e manuais; histórico de manutenção; alertas de validade e substituição.

### 6. Orçamento doméstico
Orçamento para equipar a casa, custos planejados e realizados, despesas recorrentes da residência, gastos por ambiente/categoria, metas e projeções. Separar claramente estimativas de valores efetivamente pagos.

### 7. Despensa e consumo
Itens de consumo, quantidade disponível, estoque mínimo, validade, frequência de reposição e lista de supermercado. Integrar com compras sem duplicar cadastros.

### 8. Assistente MOVIDA
Chat contextual com acesso autorizado aos dados da casa. Pode resumir, detectar lacunas, sugerir prioridades, gerar listas e preparar alterações. Antes de gravar alterações relevantes, enviar mensagens, realizar compras ou acionar serviços externos, pedir confirmação. Exibir por que cada recomendação foi feita e quais dados utilizou.

### 9. Arquivos e documentos domésticos
Guardar manuais, comprovantes, notas fiscais, garantias, contratos e fotos. Metadados por item/ambiente, permissões privadas e política de retenção.

### 10. Configurações e privacidade
Conta, dispositivos, exportação/importação, exclusão de dados, preferências de alertas, permissões da IA, integrações e trilha de alterações.

## IA proativa: regras de comportamento

- Começar por regras determinísticas e dados confiáveis; adicionar modelo generativo depois.
- Recomendações devem ter motivo, prioridade, data e ação sugerida.
- Não inventar estoque, preço, prazo, estado de conservação ou vencimento.
- Distinguir fato cadastrado, estimativa e inferência.
- Evitar alertas repetidos; agrupar recomendações semelhantes.
- Permitir silenciar, adiar, dispensar e ajustar recomendações.
- Nunca executar compra, pagamento, exclusão ou ação externa sem consentimento explícito.
- Dar ao usuário controle sobre quais áreas a IA pode consultar.

## Modelo de dados sugerido

Evoluir o esquema atual sem apagar ou renomear dados existentes. Entidades candidatas:
- homes
- rooms
- room_photos
- inventory_categories
- inventory_items
- inventory_item_events
- products
- shopping_lists
- shopping_list_items
- price_observations
- maintenance_assets
- maintenance_tasks
- maintenance_logs
- household_expenses
- pantry_items
- documents
- assistant_recommendations
- notification_preferences
- audit_events

Toda entidade privada deve ter owner_id e políticas RLS que garantam isolamento por usuário. Índices devem acompanhar as consultas reais. Arquivos devem usar buckets privados e URLs assinadas quando necessário. Migrações devem ser incrementais, revisadas e reversíveis quando possível.

## Roadmap de versões

### 0.5.2 — Estabilização e confiança
- Auditar fluxo de login, sessão, recuperação de senha e logout.
- Validar isolamento RLS entre usuários e operações no banco.
- Testar persistência e sincronização entre dispositivos.
- Corrigir parsing de moeda brasileira e validação de URLs.
- Testar filtros combinados, busca, quantidades e itens personalizados.
- Testar importação/exportação de backup, incluindo arquivo inválido e versão incompatível.
- Tratar estados de carregamento, erro, vazio e falha de rede.
- Revisar acessibilidade e uso em telas pequenas.
- Resolver alertas de segurança do Supabase, incluindo proteção contra senhas vazadas, conforme disponibilidade do projeto.
- Criar testes de regressão para os fluxos críticos.
**Critério de saída:** nenhum fluxo crítico perde dados silenciosamente; acesso a dados está isolado por usuário; build e testes passam.

### 0.6 — Casa e inventário completos
- Ficha de ambiente com fotos, medidas e observações.
- Categorias e subcategorias consistentes.
- Quantidade ideal por contexto da residência.
- Estado de conservação e localização dos itens.
- Importação guiada e edição em lote.
- Progresso por ambiente e visão de necessidades.
**Critério de saída:** usuário consegue cadastrar, revisar e administrar cada ambiente sem depender de campos livres para tudo.

### 0.7 — Compras e manutenção
- Lista de compras derivada de itens pendentes.
- Comparação de produtos com origem e data de consulta.
- Histórico de preços somente quando houver coleta confiável.
- Registro de compra, entrega e devolução.
- Cadastro de equipamentos, garantias e manutenções recorrentes.
**Critério de saída:** necessidades viram planos rastreáveis e compras concluídas atualizam o inventário mediante confirmação.

### 0.8 — Assistente proativo
- Camada de contexto com consultas autorizadas.
- Recomendações explicáveis e deduplicadas.
- Resumos semanais e alertas por prioridade.
- Preparação de alterações com prévia e confirmação.
- Limites de uso, registro de ações e controles de privacidade.
**Critério de saída:** cada recomendação tem evidência, explicação e controle do usuário; nenhuma ação sensível ocorre sem confirmação.

### 0.9 — Operação doméstica
- Despensa e reposição.
- Orçamento doméstico realizado versus planejado.
- Documentos e garantias.
- Notificações e calendário de manutenção.
- Integrações opcionais.
**Critério de saída:** os módulos compartilham os mesmos itens, ambientes e histórico sem duplicidade.

### 1.0 — Experiência integrada
- Painel doméstico personalizável.
- PWA instalável e responsiva.
- Onboarding e importação robustos.
- Monitoramento de erros, desempenho e segurança.
- Documentação de backup, recuperação e exclusão.
**Critério de saída:** fluxos principais testados de ponta a ponta, experiência móvel consistente e dados recuperáveis.

## Próxima etapa: plano de execução 0.5.2

Executar nesta ordem, sem adicionar novos módulos antes de estabilizar a base:

1. Inventariar rotas, componentes, funções de persistência, tabelas e políticas RLS atuais.
2. Reproduzir os fluxos críticos em ambiente de teste: criar conta, entrar, sair, recuperar senha, criar/editar/remover item, filtrar, salvar produto, atualizar orçamento e restaurar backup.
3. Corrigir bugs comprovados com mudanças pequenas e isoladas.
4. Adicionar validação e tratamento de erros; nunca substituir dados válidos por estado vazio em falha de rede.
5. Testar duas contas distintas para confirmar isolamento.
6. Rodar build, lint e testes; conferir preview da Vercel antes de promover para produção.
7. Atualizar changelog e checklist de release.

## Definition of Done para toda versão

- Requisitos e critérios de aceite documentados.
- Migração de banco revisada e sem perda de dados.
- RLS testado com usuários diferentes.
- Estados de carregamento, vazio e erro implementados.
- Testes de regressão dos fluxos existentes.
- Responsividade em celular e desktop.
- Build e checks aprovados.
- Preview validado antes da produção.
- Changelog, versão e instruções de backup atualizados.

## Fora do escopo por enquanto

Finanças pessoais gerais, agenda de vida, viagens, rede social, marketplace e funcionalidades comerciais. O produto permanece focado na residência; integrações só entram quando melhorarem diretamente a gestão doméstica.

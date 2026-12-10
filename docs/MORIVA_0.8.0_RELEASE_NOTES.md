# Moriva 0.8.0

**Tipo:** assistente proativo da residência  
**Base:** 0.7.0

## O que entra

- Painel de recomendações automáticas com base no inventário, manutenção, garantias, produtos e orçamento.
- Destaque de itens essenciais pendentes.
- Alertas de tarefas de manutenção atrasadas.
- Alertas de garantias que vencem nos próximos 30 dias ou venceram recentemente.
- Identificação de produtos ainda em pesquisa ou na lista.
- Sinalização quando a estimativa pendente ultrapassa o orçamento informado.
- Criação assistida de tarefas para verificar garantias, sempre por clique explícito.
- Análise local: os dados não são enviados a serviços externos nesta versão.

## Limites da IA nesta etapa

O painel é proativo e baseado em regras determinísticas, não em um modelo generativo. A integração com IA generativa exige uma chave de API configurada no servidor, definição do modelo, limites de custo e consentimento explícito antes de enviar qualquer resumo da residência a um provedor externo. Nenhuma chave foi inventada ou armazenada no código.

## Validação

- Recomendações mudam quando inventário, tarefas, garantias, produtos ou orçamento são atualizados.
- Garantias recentes e próximas são detectadas sem alertas permanentes de registros muito antigos.
- Criar lembretes não duplica tarefas existentes.
- Dados continuam privados no Supabase por usuário e não são transmitidos pela análise local.

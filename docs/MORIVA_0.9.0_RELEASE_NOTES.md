# Moriva 0.9.0

**Tipo:** operação doméstica, despensa, documentos e orçamento  
**Base:** 0.8.0

## O que entra

- Controle de despensa com quantidade, unidade, estoque mínimo, validade, categoria e localização.
- Alertas para estoque baixo, validade próxima e produtos vencidos.
- Envio manual de itens da despensa para a central de compras, sem duplicar entradas pendentes.
- Arquivo de documentos domésticos por tipo, ambiente e item relacionado.
- Referências HTTPS para notas fiscais, garantias, manuais, contratos, plantas e laudos.
- Orçamento doméstico com despesas planejadas e realizadas, categoria, ambiente e data.
- Resumo de estimativa pendente, despesas planejadas, gastos realizados e saldo.
- Assistente proativo passa a considerar estoque e gastos realizados.
- Backup valida despensa, despesas e referências documentais.

## Privacidade e armazenamento

Os dados permanecem no registro individual do usuário no Supabase, protegido pelas políticas RLS existentes. Os documentos são cadastrados como referências HTTPS para arquivos em serviços que o proprietário já controla. Upload de arquivos diretamente para um bucket privado do Supabase ainda requer criação e validação do bucket e de suas políticas de Storage.

## Limitações

- Estoque e validade são atualizados manualmente, sem integração automática com leitor de código de barras ou supermercado.
- Documentos são links, não cópias de arquivos enviadas ao Moriva.
- Notificações push, calendário e lembretes fora do aplicativo ainda não estão ativados.

## Validação

- Criar, atualizar e excluir itens da despensa.
- Confirmar alertas de estoque e validade.
- Enviar item para a central de compras e confirmar que não duplica.
- Registrar despesas planejadas e realizadas e conferir os totais.
- Cadastrar e abrir referência documental HTTPS.
- Exportar e importar backup com todos os módulos.

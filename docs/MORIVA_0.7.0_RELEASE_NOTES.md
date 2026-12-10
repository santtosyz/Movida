# Moriva 0.7.0

**Tipo:** compras e manutenção residencial  
**Base:** 0.6.0

## O que entra

- Central de manutenção com tarefas únicas ou recorrentes, ambiente, equipamento vinculado, data, frequência e observações.
- Tarefas recorrentes avançam automaticamente para a próxima data quando concluídas.
- Identificação de tarefas atrasadas, vencendo hoje e próximas.
- Registro de data da compra, prazo de garantia, manual e comprovante por URL HTTPS em cada item do inventário.
- Status dos produtos: pesquisando, na lista, comprado, recebido ou devolvido.
- Histórico manual de preços com valor, data e loja de origem.
- Backup valida tarefas de manutenção, garantias e histórico de preços.
- Nenhuma migração de banco: dados continuam no JSONB individual com RLS.

## Limitações

- Acompanhamento de preço é manual, não monitoramento automático em segundo plano.
- Manuais e comprovantes são guardados como URLs, não como upload de arquivos.
- Lembretes aparecem dentro do aplicativo; notificações push e integração com calendário ficam para a etapa de operação doméstica.

## Validação

- Criar tarefa única e recorrente.
- Concluir tarefa recorrente e confirmar a próxima data.
- Atualizar status de produto e registrar dois preços, verificando histórico e datas.
- Salvar garantia e URLs de documentos em um item e confirmar persistência após recarregar.
- Exportar e importar backup com tarefas, histórico e dados de garantia.

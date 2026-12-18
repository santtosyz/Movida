# MOVIDA 1.1.0 — planejamento, compras e controle da casa

A versão 1.1 amplia a aplicação existente sem substituir o modelo de dados atual. A compatibilidade com os inventários anteriores é mantida por normalização dos dados durante o carregamento.

## Implementado nesta entrega

### Planejamento e inventário
- Itens personalizados associados a ambientes, com prioridade, estimativa unitária e quantidade necessária.
- Situação separada em **Tenho**, **Preciso comprar** e **Não tenho**.
- Busca por nome, ambiente e categoria, com filtros por situação, ambiente, categoria e prioridade.
- Quantidade atual e quantidade necessária para identificar faltas parciais.

### Compras e finanças
- Lista de compras gerada a partir dos itens marcados como **Preciso comprar**, com quantidade restante e subtotal estimado.
- Registro de compras reais de itens e produtos, com preço unitário, quantidade, total, loja e data.
- Orçamento separado entre gasto real registrado e estimativa para concluir o planejamento.
- Indicador de uso do orçamento e estimativa de tempo pela meta mensal.
- Histórico de compras, preços informados e atividade do planejamento.
- Comparação do menor e maior preço já registrado manualmente para cada produto.

### Experiência
- Dashboard e banners próprios por seção.
- Layout responsivo mobile-first, componentes e campos renovados, animações leves e suporte a `prefers-reduced-motion`.
- Assistente local baseado em regras transparentes para destacar pendências, manutenção e garantias.

### Dados e recuperação
- Novos dados guardados no JSON privado já associado à conta, preservando o esquema atual do Supabase.
- RLS da tabela `moriva_user_data` verificado: habilitado, com políticas de leitura, inserção e atualização por proprietário.
- Backup versionado (formato 2), compatível com backups legados.
- Validação dos dados importados e exportação de uma cópia do estado atual antes de restaurar outro backup.

## Recursos explicitamente futuros

- Assistente generativo: depende de provedor/modelo, segredo no servidor e consentimento do usuário.
- Casa compartilhada: depende de modelo multiusuário, convites, papéis e políticas RLS específicas. Não é habilitada no modelo atual de casa individual.
- Comparação automática: depende de APIs/parcerias e fontes confiáveis das lojas. A comparação atual utiliza preços que a pessoa registra.
- Scanner de comprovantes: depende de armazenamento privado e mecanismo OCR. O histórico de compras atual é preenchido manualmente.

Esses itens aparecem como próximos passos e não são apresentados como funcionalidades já ativas.

## Validação e publicação

- GitHub Actions concluiu com sucesso os testes unitários, a checagem de TypeScript, a auditoria de dependências e o build de produção no commit final de implementação.
- O preview da Vercel está `READY` para o commit `dc64ce0078742bcbb7348bf13bf39e2e31acf0b6`.
- O PR de implementação foi consolidado na branch de preparação da 1.1; o PR de lançamento permanece aberto para integrar esta versão à `main`.
- Antes de lançamento amplo, fazer validação manual de login/recuperação, sincronização, importação/restauração e fluxos móveis com contas reais.
- A proteção contra senhas vazadas ainda precisa ser habilitada nas configurações de autenticação do Supabase.

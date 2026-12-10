# Moriva 0.5.2

**Tipo:** estabilização, segurança de persistência e correções de dados  
**Base:** 0.5.1

## Alterações

- A leitura dos dados da nuvem agora é pré-requisito para liberar gravações autenticadas.
- Uma falha ao consultar o Supabase não é tratada como uma conta vazia e não libera a gravação de um estado local sobre a nuvem.
- Gravações de sincronização são enfileiradas para preservar a ordem das atualizações.
- O cache local passa a ser separado por usuário autenticado.
- A tela de carregamento diferencia busca em andamento de falha e oferece nova tentativa.
- A importação de backup valida a estrutura e pede confirmação antes de substituir dados existentes.
- Preços em formato brasileiro são interpretados corretamente, inclusive valores como R$ 1.299,90.
- A extração de produtos aceita apenas URLs HTTPS das lojas permitidas, limita o tamanho do HTML e valida imagens externas HTTPS.
- O PostCSS transitivo do Next é fixado em 8.5.34 por override restrito à dependência Next, corrigindo o alerta de dependência vulnerável sem forçar um salto de versão principal.
- Versão atualizada no aplicativo e no pacote.

## Segurança e compatibilidade

- Nenhuma tabela, registro ou política do Supabase foi apagada ou recriada.
- A tabela `public.moriva_user_data` permanece protegida por RLS.
- A sincronização continua usando a chave publicável no cliente, nunca uma chave secreta.
- Backups anteriores continuam aceitos se mantiverem a estrutura básica de perfil e itens.
- O cache local antigo sem identificação de usuário não é associado automaticamente a uma conta, para evitar misturar dados entre contas. Se houver dados somente nesse cache, importe o backup exportado anteriormente na conta correta.

## Validação necessária antes de produção

- Build de produção e verificações de CI.
- Login, logout, recuperação de senha e atualização de senha.
- Teste de falha de rede durante leitura da nuvem, confirmando que nenhum estado vazio é enviado.
- Teste de gravações rápidas e leitura em outro dispositivo.
- Importação de backup válido, inválido e confirmação de substituição.
- Preços com vírgula decimal e separador de milhar.
- Filtros combinados e quantidades do inventário.

## Pendência externa

O Supabase reporta a proteção contra senhas vazadas desativada. A documentação informa que esse recurso depende do plano Pro ou superior e é configurado no painel de Auth. O conector disponível permite auditar o alerta, mas não alterar essa configuração de Auth.

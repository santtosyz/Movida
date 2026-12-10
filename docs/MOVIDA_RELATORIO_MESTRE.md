# MOVIDA / Moriva — relatório mestre de estado, lacunas e lançamento

**Data da revisão:** 10/12/2026  
**Repositório:** https://github.com/santtosyz/Movida  
**Aplicação observada:** https://movida-oask8mdwu-santtosyz.vercel.app/  
**Versão de produto:** 0.4.0

## 1. Resumo executivo

O Moriva 0.4 foi integrado à branch principal após o workflow de produção da PR #1 concluir com sucesso. O merge foi feito por squash. Em seguida, foram publicados dois ajustes adicionais na branch principal: a distinção explícita entre cômodos estruturais e ambientes funcionais, e uma navegação mobile em grade para evitar que as abas fiquem cortadas horizontalmente. Esses dois últimos commits precisam concluir o CI e o deploy de produção antes de serem considerados publicados.

A aplicação já possui uma base funcional para planejamento doméstico, inventário, compras, orçamento, autenticação e backup. Ela ainda não é o assistente pessoal completo descrito na visão MOVIDA. Não há provedor de IA generativa conectado, nem agenda/tarefas/documentos integrados, nem comparação automática e contínua de preços entre lojas.

## 2. Infraestrutura e estado verificado

| Componente | Estado observado | Observação |
|---|---|---|
| GitHub | Conectado | Repositório santtosyz/Movida |
| Vercel | Aplicação publicada | Domínio de preview informado pelo usuário; produção pós-merge deve ser confirmada |
| Supabase | Projeto ativo | Projeto bxsmketxoetdlehvdscy |
| Tabela pessoal | Existe | public.moriva_user_data |
| RLS | Habilitado | Políticas por auth.uid() verificadas anteriormente |
| CI | Build aprovado na PR #1 | Workflow 48620005183, conclusão success |
| PR #1 | Mesclada | Squash merge concluído |
| Dados | Preservados | Nenhuma exclusão ou reset executado |
| Proteção contra senhas vazadas | Pendente | Advisor de segurança reporta configuração desativada |

## 3. Funcionalidades presentes no código

- Painel inicial com indicadores de itens planejados, adquiridos e estimativa pendente.
- Questionário de moradores, tipo de imóvel, quantidade de cômodos, ambientes funcionais, móveis/eletrodomésticos e utensílios.
- Catálogo doméstico ampliado, com mais de 250 opções adicionais de itens pequenos e grandes.
- Ambientes adicionais, busca de utensílios e deduplicação do catálogo.
- Inventário com quantidade existente e necessária, status de aquisição, edição de estimativa e itens personalizados.
- Central de compras com tentativa de extração de metadados por URL.
- Domínios permitidos para Mercado Livre, Amazon, Shopee, Magazine Luiza, Mobly e AliExpress.
- Orçamento total e valor mensal pretendido.
- Preferências visuais de tema e cor.
- Cadastro, login, recuperação de senha e logout via Supabase Auth.
- Sincronização do objeto de dados do usuário com Supabase e cópia local no navegador.
- Exportação e importação de backup JSON.
- CI de build de produção com GitHub Actions.

## 4. Clarificação do modelo da moradia

O produto deve manter duas medidas independentes:

1. **Cômodos estruturais:** quantidade física informada no imóvel.
2. **Ambientes funcionais:** espaços utilizados para organizar o inventário, mesmo quando integrados.

Exemplo: uma kitnet pode ter 2 cômodos estruturais e 5 ambientes funcionais selecionados (quarto, cozinha, sala, banheiro e varanda). A contagem dos ambientes não deve ser limitada pela quantidade de cômodos. O catálogo e o planejamento devem se orientar pelos ambientes funcionais.

Foi atualizado o texto do questionário e do resumo para comunicar essa distinção. A navegação mobile também recebeu um ajuste para quebrar as abas em duas colunas em telas pequenas.

## 5. Limitações e lacunas conhecidas

### Casa e inventário
- Revisar classificação e cobertura de todos os itens do catálogo.
- Melhorar quantidades sugeridas por tipo de item, moradores e ambientes.
- Permitir editar cômodos e ambientes sem refazer todo o questionário.
- Tratar melhor ambientes integrados e itens compartilhados.
- Adicionar categorias e subcategorias, filtros por ambiente, prioridade e status.
- Garantir que itens já existentes sejam reconciliados sem duplicação quando o catálogo evoluir.

### Compras
- Extração de metadados é baseada em HTML/meta tags e pode ser bloqueada por lojas.
- Não existe garantia de extrair preço, estoque, variante ou frete.
- Não existe monitoramento automático de preços ou histórico de preço.
- Comparação entre produtos equivalentes ainda precisa ser implementada.
- A validação de URLs e redirecionamentos deve ser testada contra SSRF e destinos inesperados antes de ampliar os domínios.

### Inteligência artificial
- Nenhum provedor generativo está conectado.
- Não há memória conversacional persistente da IA nem recomendações proativas automatizadas.
- A arquitetura futura deve manter regras locais para tarefas previsíveis e usar IA externa apenas quando configurada, com limites e transparência de custo.

### Assistente pessoal geral
- Agenda, tarefas, lembretes, documentos, notas e rotinas ainda não foram implementados como módulos integrados.
- Notificações e automações dependem de integração e permissões adicionais.

### Segurança, sincronização e qualidade
- Confirmar variáveis públicas do Supabase no ambiente Production e Preview da Vercel.
- Confirmar Site URL e Redirect URLs no Supabase Auth para o domínio final.
- Habilitar proteção contra senhas vazadas no Supabase Auth.
- Testar cadastro, confirmação de e-mail, login, redefinição de senha e logout.
- Testar sincronização em dois dispositivos e resolução de conflito entre dados locais e nuvem.
- Revisar a migração SQL antes de qualquer aplicação manual; a tabela já existe e não deve ser recriada ou apagada.
- Testar backup e restauração com dados reais não sensíveis de teste.
- Adicionar testes automatizados de componentes e fluxos críticos.
- Executar auditoria de dependências e segurança.
- Verificar acessibilidade, desempenho e comportamento em larguras pequenas.

## 6. Recursos necessários

| Recurso | Necessidade |
|---|---|
| GitHub | Já disponível para código, revisão e CI |
| Vercel | Já hospeda a aplicação; confirmar deploy e variáveis |
| Supabase | Já fornece Auth e banco; ajustar URLs e segurança |
| Provedor de IA | Necessário apenas para IA generativa; selecionar opção com plano gratuito e limites claros |
| APIs de lojas | Não são obrigatórias para catálogo manual; APIs oficiais seriam preferíveis para dados mais confiáveis |
| Domínio próprio | Opcional; URL Vercel atende ao início |
| Notificações | Exigem decisão técnica e permissões do dispositivo |
| Backup | Recurso já implementado; falta validar restauração e rotina |

## 7. Plano de execução recomendado

### P0 — Estabilização do lançamento
- Aguardar CI dos commits pós-merge.
- Confirmar deploy de produção na Vercel.
- Validar URL de produção, autenticação e variáveis.
- Habilitar proteção contra senhas vazadas.
- Testar fluxo básico em celular e computador.
- Fazer backup antes de alterações estruturais no banco.

### P1 — Moriva 0.5: casa e inventário inteligente
- Modelo explícito de cômodos estruturais e ambientes funcionais.
- Editor de ambientes.
- Catálogo revisado e categorizado.
- Quantidades sugeridas com regras claras.
- Importação e migração de dados sem duplicações.
- Testes de inventário.

### P2 — Moriva 0.6: compras e orçamento
- Normalização de produtos.
- Histórico de preços e comparação.
- Priorização por orçamento e necessidade.
- Melhorias na extração, com fallback manual robusto.

### P3 — Moriva 0.7: inteligência híbrida
- Seleção e configuração de provedor de IA.
- Camada de contexto e permissões.
- Assistente com consultas aos dados pessoais.
- Recomendações e alertas sob demanda.
- Limites de uso e custos explícitos.

### P4 — Moriva 0.8: assistente pessoal
- Agenda, tarefas, lembretes, notas, documentos e rotinas.
- Integrações opcionais e automações.

### P5 — Moriva 1.0
- Testes ponta a ponta.
- Segurança e privacidade.
- Backup/recuperação testados.
- Desempenho e acessibilidade.
- Documentação final e critérios de operação.

## 8. Critérios para considerar o lançamento estável

- CI verde no commit mais recente da branch main.
- Deploy de produção concluído na Vercel e URL pública confirmada.
- Cadastro e login validados.
- Dados sincronizados em dois dispositivos.
- Backup exportado e importado com sucesso.
- Navegação sem corte horizontal no celular.
- Dados pessoais protegidos por RLS.
- Nenhuma chave secreta exposta no cliente.
- Pendências de segurança do Supabase tratadas ou formalmente aceitas.

## 9. Limites desta auditoria

Esta revisão combina inspeção do código no GitHub, estado do Supabase, resultado do CI e captura de tela fornecida pelo usuário. Não equivale a um teste ponta a ponta com credenciais reais, não comprova todos os fluxos de autenticação e não confirma, por si só, que os commits pós-merge já foram publicados na Vercel. Esses pontos permanecem como validações de lançamento.

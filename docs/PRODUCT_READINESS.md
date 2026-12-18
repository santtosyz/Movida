# MOVIDA — diagnóstico de prontidão para produto

## Confiabilidade e segurança
- [ ] Validar esquema dos dados antes de carregar/sincronizar.
- [ ] Testar backup exportado, importação, restauração e conflitos de versão.
- [ ] Confirmar autenticação e recuperação de senha com Supabase.
- [ ] Auditar RLS para owner/editor/viewer e impedir acesso cruzado entre casas.
- [ ] Verificar que segredos nunca são enviados ao cliente nem versionados.
- [ ] Testar falhas de rede sem sobrescrever dados locais válidos.

## Planejamento e compras
- [ ] Onboarding orienta a criação da casa, ambientes, prioridades e orçamento.
- [ ] Checklist distingue tenho, preciso comprar e não preciso.
- [ ] Permite itens e ambientes personalizados e quantidade/unidade.
- [ ] Compra registra preço efetivo, data e observação, sem confundir com estimativa.
- [ ] Resumo financeiro apresenta planejado, adquirido, gasto real e saldo de forma consistente.

## Mobile e acessibilidade
- [ ] Testar larguras pequenas, teclado virtual, modais e scroll.
- [ ] Verificar foco, labels, contraste, áreas de toque e leitor de tela.
- [ ] Respeitar preferência por redução de movimento.
- [ ] Testar navegação, estados vazios, carregamento, erro e sucesso.

## Catálogo e preços
- [ ] Cada preço tem tipo (estimativa/cotação), moeda, fonte e data.
- [ ] Mostrar região e validade/disponibilidade quando houver dados reais.
- [ ] Não afirmar preço ao vivo se a fonte não oferecer atualização em tempo real.
- [ ] Tratar produto sem preço como desconhecido, não como zero.

## Recursos avançados
- [ ] Compartilhamento usa links/token não previsíveis e controle de revogação.
- [ ] Reservas de presentes evitam dupla reserva por operação atômica.
- [ ] IA recebe somente contexto mínimo necessário e não pode executar ações sem confirmação.
- [ ] Metas e recomendações são explicáveis e editáveis.

## Preparação comercial
- [ ] Política de privacidade e termos revisados por profissional jurídico.
- [ ] Canal de suporte, SLA realista e fluxo de exclusão/exportação de conta.
- [ ] Métricas de produto minimizadas e consentimento quando necessário.
- [ ] Monitoramento de erros sem capturar conteúdo sensível.
- [ ] Nome, domínio, marca e comunicação revisados.
- [ ] Build, smoke tests e rollback documentados antes do lançamento.

## Critério de lançamento
Não lançar para público amplo enquanto houver falha de segurança, perda de dados, sincronização inconsistente ou erro crítico de fluxo. Marcar cada item como concluído somente após evidência de teste.

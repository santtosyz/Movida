# MOVIDA 1.1.0 — atualização de prontidão de produto

Esta branch organiza a evolução do MOVIDA para uma versão 1.1, preservando a aplicação atual como base. O pacote de protótipo antigo não foi copiado por cima do app: isso evitaria regressão de funcionalidades já presentes no repositório.

## Escopo desta atualização
- Versão do pacote definida como `1.1.0` nesta branch.
- Checklist de prontidão de produto e lançamento documentado.
- Plano de testes manuais e critérios de aceite.
- Guia inicial de suporte e triagem.
- Rascunhos de Política de Privacidade e Termos de Uso, sujeitos a revisão jurídica.

## Itens que dependem de validação ou serviços
- Validar autenticação, recuperação de conta e sincronização Supabase no ambiente real.
- Revisar políticas RLS por papel e testar acesso entre usuários/casas.
- Verificar backup/restore ponta a ponta e recuperação de dados corrompidos.
- Validar preços e fontes do catálogo; preços estimados devem estar identificados como estimativas.
- Executar testes em dispositivos móveis reais e build de produção.
- Configurar monitoramento, suporte e métricas com dados mínimos necessários.

## Estado
Esta branch é uma preparação de release e documentação, não uma confirmação de deploy nem de aprovação de build. O merge na `main` e a publicação na Vercel devem ocorrer após revisão e CI verde.

# Moriva 1.0.0

**Tipo:** primeira versão integrada do assistente residencial  
**Base:** 0.9.0

## Escopo consolidado

- Perfil residencial, moradores, imóvel e ambientes.
- Ficha de ambientes com medidas, foto de referência HTTPS e observações.
- Inventário doméstico com categoria, estado, localização, quantidade e estimativa.
- Central de compras com status e histórico manual de preços.
- Manutenção recorrente, prazos, equipamentos, garantias e referências de manuais/comprovantes.
- Assistente proativo com recomendações locais e privadas.
- Análise generativa opcional via OpenAI Responses API, protegida por sessão Supabase validada no servidor.
- Consentimento explícito antes de enviar um resumo limitado da residência; não são enviados links documentais, notas livres ou dados de conta.
- Despensa com estoque mínimo e validade.
- Documentos domésticos organizados por tipo, ambiente e item, com links HTTPS.
- Orçamento com despesas planejadas e realizadas.
- Login, persistência por usuário no Supabase, RLS e sincronização.
- Backup de exportação/importação com validação.
- PWA instalável, manifesto, ícone e página de contingência offline.
- Service worker armazena apenas recursos estáticos e nunca armazena HTML autenticado, respostas do Supabase, rotas de API ou dados pessoais.

## Privacidade e limites

- O aplicativo continua privado e orientado a uma única residência por conta.
- A análise proativa por regras funciona localmente. A análise generativa opcional exige OPENAI_API_KEY configurada no servidor Vercel e uma conta de API OpenAI com faturamento próprio.
- O modelo padrão da análise generativa é gpt-6-luna, podendo ser alterado pela variável MORIVA_AI_MODEL. A chave nunca é exposta ao navegador.
- Para ativar: adicionar OPENAI_API_KEY nas variáveis de ambiente da Vercel, nos ambientes desejados, e fazer novo deploy. Não usar o prefixo NEXT_PUBLIC_ para essa chave. O uso da API é faturado separadamente da assinatura ChatGPT.
- O endpoint valida o access token com Supabase Auth antes de chamar a OpenAI, limita o resumo enviado a 30 KB e a resposta a 1.200 tokens, e envia store:false para não guardar a resposta para recuperação posterior via API.
- O service worker não oferece edição offline nem cache de dados domésticos. A conexão continua necessária para autenticar, carregar e sincronizar a residência.
- Documentos são referências HTTPS; upload direto para Storage privado ainda requer bucket e políticas próprias.
- Notificações push e sincronização com calendário não estão ativadas.

## Checklist de liberação

- Build de produção e auditoria de dependências.
- Instalação PWA em desktop e Android compatível.
- Teste de atualização do service worker e fallback offline.
- Login, recuperação de senha, logout e sincronização com duas sessões/dispositivos.
- Exportação e importação de backup completo.
- Teste de isolamento entre usuários e revisão final das políticas RLS.
- Teste responsivo em telas pequenas e grandes.

# MOVIDA 1.1.0 — assistente pessoal do lar

Aplicação privada para planejar a casa, manter um inventário doméstico detalhado, organizar compras e acompanhar orçamento. O projeto é pessoal, sem proposta comercial.

## Stack
- Next.js 15, React 19 e TypeScript
- Supabase Auth para contas e sessões
- Supabase Database para sincronização privada por usuário
- Armazenamento local como apoio e contingência
- Vercel para hospedagem

## Desenvolvimento local
```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse http://localhost:3000.

## Variáveis de ambiente
Configure no ambiente local e na Vercel:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (recomendado) ou `NEXT_PUBLIC_SUPABASE_ANON_KEY` (compatibilidade com integrações antigas)

Use somente a chave publicável (`sb_publishable_...`) no navegador. **Nunca** coloque `service_role`, secret keys ou credenciais administrativas em variáveis `NEXT_PUBLIC_*` ou no código do cliente.

Na Vercel, configure as variáveis para Production, Preview e Development conforme necessário e faça um novo deploy após salvá-las.

## Supabase Auth
No painel do Supabase, em Authentication → URL Configuration:
- Defina Site URL para o domínio principal publicado.
- Adicione o domínio de produção e os domínios de preview usados como Redirect URLs.
- Mantenha confirmação de e-mail habilitada se desejar validar os cadastros.
- Ative a proteção contra senhas vazadas em Authentication → Settings → Password Security.

A tabela `public.moriva_user_data` deve permanecer com RLS habilitado e políticas que restrinjam cada linha ao `auth.uid() = user_id`. Não conceda acesso público/anon aos dados pessoais.

## Deploy na Vercel
- Repositório: `santtosyz/Movida`
- Framework: Next.js
- Root Directory: `.`
- Build Command: `npm run build`
- Install Command: `npm install`
- Output Directory: deixe o padrão automático do Next.js.

## Funcionalidades atuais
- Filtros combináveis no inventário por situação (todos, pendentes e adquiridos), ambiente e busca por nome/ambiente, sem diferenciar acentos.
- Contagem de resultados e ação para limpar filtros.
- Catálogo doméstico ampliado com centenas de itens pequenos, consumíveis, reposições e manutenção; veja `docs/MORIVA_0.5_CATALOGO.md`.
- Cadastro, login, recuperação de senha e logout.
- Questionário da residência e inventário por ambiente.
- Catálogo ampliado de utensílios, móveis, limpeza, lavanderia, cama/banho, ferramentas e segurança.
- Quantidades existentes/necessárias, checklist e itens personalizados.
- Central de produtos com tentativa de leitura de metadados de lojas suportadas.
- Orçamento, preferências visuais e backup JSON.

A extração de produto depende do HTML e das políticas de cada loja, podendo falhar. O assistente generativo ainda não está conectado a um provedor de IA.

## Validação antes de publicar
- Confirmar build de produção no CI e na Vercel.
- Testar cadastro, confirmação de e-mail, login, recuperação e logout.
- Testar sincronização com a mesma conta em dois dispositivos.
- Testar backup/exportação e importação.
- Conferir as políticas RLS após qualquer alteração de schema.

## Segurança e dados
- Nunca commitar arquivos `.env*` reais.
- Nunca expor chaves secretas ou `service_role`.
- Não apagar a tabela nem redefinir os dados pessoais durante atualizações.
- Exporte um backup JSON periodicamente.


## Atualização 1.1
Consulte [notas da versão](RELEASE_NOTES_1.1.md), [prontidão de produto](docs/PRODUCT_READINESS.md), [plano de testes](docs/TEST_PLAN_1_1.md), [guia de suporte](docs/SUPPORT_1_1.md) e os rascunhos de [privacidade](docs/legal/PRIVACY_POLICY_DRAFT_1_1.md) e [termos](docs/legal/TERMS_DRAFT_1_1.md). Os documentos legais exigem revisão e preenchimento antes de publicação.

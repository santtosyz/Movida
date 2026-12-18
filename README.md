# MOVIDA 2.0 — Seu lar, no seu ritmo

O MOVIDA é um organizador pessoal da casa. Reúne planejamento dos ambientes, inventário, compras, manutenção e orçamento em uma experiência mobile-first.

## O que existe no produto

- **Visão geral:** resumo do inventário, itens adquiridos, estimativa pendente e prioridades.
- **Minha casa:** ambientes e detalhes dos cômodos.
- **Checklist:** catálogo doméstico, itens personalizados, busca, filtros por situação/ambiente, quantidades e edição de preço estimado.
- **Feira da Casa:** espaço dedicado ao planejamento da casa.
- **Central de compras:** cadastro de produtos, links de lojas, tentativa de leitura de metadados, situação da compra e histórico de preços consultados.
- **Manutenção:** tarefas e cuidados dos ambientes e bens.
- **Assistente:** recomendações locais com base nos dados disponíveis no app. Não depende de um modelo generativo externo.
- **Orçamento:** limite total, meta mensal e estimativas.
- **Meu perfil:** configuração residencial, tema claro/escuro, cinco cores de destaque, exportação e importação de backup.

## MOVIDA 2.0 — experiência

- Navegação mobile fixa na parte inferior, com acesso horizontal a todas as nove áreas.
- Respeito à área segura dos aparelhos (safe area) e rolagem horizontal por toque.
- Painéis com hierarquia visual mais clara, profundidade sutil e estados de interação consistentes.
- Movimento discreto, com respeito à preferência do sistema por movimento reduzido.
- Identidade visual renovada e linguagem mais orientada à rotina real da casa.

## Tecnologia

- Next.js 15, React 19 e TypeScript
- Supabase Auth para contas e sessões
- Supabase Database para sincronização privada por usuário
- Armazenamento local como apoio e contingência
- Vercel para hospedagem

## Desenvolvimento

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse http://localhost:3000.

## Variáveis de ambiente

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (recomendado) ou `NEXT_PUBLIC_SUPABASE_ANON_KEY` (compatibilidade)

Use somente a chave publicável no navegador. Nunca exponha `service_role`, chaves secretas ou credenciais administrativas em variáveis `NEXT_PUBLIC_*`.

## Segurança e dados

- Os dados domésticos são privados por usuário.
- A tabela `public.moriva_user_data` deve manter RLS habilitado e políticas que restrinjam cada linha a `auth.uid() = user_id`.
- Não apagar a tabela nem redefinir dados pessoais durante atualizações.
- Exporte backups periodicamente e teste a restauração antes de depender dela.

## Limitações conhecidas

- A extração de metadados de produtos depende do HTML e das políticas de cada loja, podendo falhar.
- O assistente atual usa regras e contexto local do aplicativo. Um assistente generativo conectado a provedor externo ainda não está implementado.
- O histórico de preço registra consultas feitas pelo usuário, não monitora preços automaticamente.
- A versão 2.0 desta entrega prioriza a experiência visual e a navegação; novas automações devem ser adicionadas com testes e validação de privacidade.

## Antes de publicar

1. Executar `npm run typecheck`, `npm test` e `npm run build`.
2. Testar cadastro, login, recuperação de senha e logout.
3. Testar sincronização em dois dispositivos.
4. Testar importação/exportação de backup.
5. Confirmar políticas RLS e variáveis de ambiente na Vercel.

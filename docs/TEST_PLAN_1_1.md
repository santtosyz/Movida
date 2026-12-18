# Plano de testes MOVIDA 1.1

## Conta e sessão
- Criar conta, confirmar e-mail, entrar, sair e recuperar senha.
- Tentar acessar dados de outra conta e confirmar bloqueio.
- Testar sessão expirada e falha temporária do Supabase.

## Dados e backup
- Criar casa, ambiente, item e compra; recarregar e confirmar persistência.
- Exportar backup, apagar dados de teste e importar backup.
- Importar JSON inválido, incompleto e de versão anterior; confirmar mensagem segura sem perda do estado atual.
- Testar offline e reconexão sem duplicação ou sobrescrita inesperada.

## Checklist e financeiro
- Alternar estados do item e confirmar filtros/contadores.
- Registrar preço estimado diferente do preço pago e verificar totais.
- Validar quantidades, valores zero, valores grandes e campos vazios.
- Confirmar exclusão e edição em todas as telas que usam o item.

## Mobile e acessibilidade
- Testar viewport 320px, 375px, 430px e tablet.
- Usar teclado virtual em campos de texto e moeda.
- Navegar só por teclado e testar labels/foco.
- Testar redução de movimento, contraste e feedback de erro/sucesso.

## Release
- `npm ci`
- `npm run typecheck`
- `npm test`
- `npm run build`
- Smoke test na URL de preview e conferência de logs/monitoramento.

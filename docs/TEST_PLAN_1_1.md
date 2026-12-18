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
## Novos fluxos da versão 1.1
- Adicionar item personalizado em ambientes diferentes, com prioridade, estimativa e quantidade necessária.
- Alternar entre Tenho, Preciso comprar e Não tenho; conferir se a lista automática mostra apenas a quantidade que falta.
- Registrar uma compra de item e outra de produto; conferir quantidade, preço real, loja, data e total no histórico.
- Registrar preços diferentes em dias distintos e conferir menor/maior valor armazenado, sem chamar isso de cotação automática.
- Definir orçamento e meta mensal; conferir gasto real, estimativa pendente, saldo e barra de progresso.
- Gerar backup 1.1, restaurar arquivo legado, restaurar backup 1.1 e tentar arquivo adulterado; confirmar cópia de segurança antes de sobrescrever.
- Conferir se banners, menus, formulários, lista de compras e histórico permanecem utilizáveis em 320px, 375px e 430px.
- Confirmar que a opção de movimento reduzido desativa as animações decorativas.

## Fora do escopo funcional desta versão
- IA generativa, compartilhamento multiusuário, coleta automática de preços e OCR de comprovantes permanecem como roadmap, até existirem integrações, credenciais e políticas de acesso/consentimento validadas.

# Moriva 0.6.0

**Tipo:** casa e inventário detalhados  
**Base:** 0.5.2

## O que entra

- Nova área "Minha casa" para administrar os ambientes depois do onboarding.
- Ficha por ambiente com área, comprimento, largura, pé-direito, foto de referência por URL HTTPS e observações.
- Inclusão de novos ambientes sem refazer o questionário.
- Ao criar um ambiente, o catálogo sugere os itens correspondentes sem duplicar itens já cadastrados.
- Cada item pode receber categoria, estado de conservação, localização interna e observações.
- Filtro do detalhamento por ambiente.
- Layout responsivo para celular e desktop.
- Novos campos são persistidos no mesmo registro JSONB por usuário, sem migração ou alteração das políticas RLS.

## Preservação

- Itens, quantidades, estimativas, status de aquisição, produtos, orçamento e perfil existentes são mantidos.
- Os novos campos são opcionais e não exigem preenchimento para continuar usando o inventário.
- Ambientes adicionados ao perfil não apagam nem renomeiam ambientes anteriores.

## Limitações conhecidas

- A foto do ambiente é cadastrada por URL HTTPS. Upload direto para armazenamento privado ainda depende da configuração de Storage e das políticas do bucket.
- Edição em lote ainda não entrou nesta versão.
- As sugestões do catálogo são regras locais, não uma análise generativa.

## Validação antes de produção

- Criar ambiente e confirmar que o catálogo correspondente é sugerido.
- Editar medidas, foto e observações, recarregar e confirmar persistência.
- Atualizar categoria, estado e localização de um item, recarregar e confirmar persistência.
- Testar os formulários em telas pequenas.
- Confirmar que inventário anterior permanece intacto.

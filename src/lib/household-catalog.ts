// Catálogo doméstico Moriva 0.5. Itens pequenos e consumíveis incluídos para evitar esquecimentos.
type CatalogRow = [string, string, string, number, number, string];
const rows: CatalogRow[] = [];
function add(room: string, emoji: string, names: string, low = 5, high = 40, priority = "Importante") {
  for (const name of names.split("|").map(x => x.trim()).filter(Boolean)) rows.push([name, room, emoji, low, high, priority]);
}
add("Cozinha","🍳","Panela de pressão|Panela pequena|Panela média|Panela grande|Caçarola|Panela de leite|Leiteira|Frigideira antiaderente|Frigideira de ferro|Wok|Chapa|Cuscuzeira|Panela de vapor|Forma de bolo|Forma de pudim|Forma de pizza|Assadeira retangular|Assadeira redonda|Refratário pequeno|Refratário grande|Forma de pão|Forma de muffin|Grade de resfriamento|Papel manteiga|Tapete de silicone",20,500,"Essencial");
add("Cozinha","🔪","Faca do chef|Faca de pão|Faca de legumes|Faca de desossar|Faca para carne|Faca para tomate|Chairá|Afiador de facas|Tesoura multiuso|Tesoura para aves|Descascador julienne|Mandoline|Fatiador de ovos|Cortador de legumes|Cortador de maçã|Cortador de abacaxi|Espremedor de limão|Espremedor de batata|Amassador de alho|Pilão e socador|Moedor de pimenta|Moedor de café|Abridor de vinho|Abridor de potes|Quebra-nozes|Descaroçador|Boleador|Peneira de chá|Peneira de farinha|Coadores de café|Suporte para filtro de café|Prensa francesa|Cafeteira italiana|Coador de pano",5,180,"Importante");
add("Cozinha","🥄","Colher de chá|Colher de sobremesa|Colher de sopa|Garfo de mesa|Garfo de sobremesa|Faca de mesa|Faca de manteiga|Talher infantil|Conjunto de servir|Concha pequena|Concha grande|Escumadeira de arame|Escumadeira de nylon|Espátula de bolo|Espátula para peixe|Pegador de massa|Pegador de pão|Pegador de açúcar|Pegador de gelo|Pegador de salada|Pinça de cozinha|Batedor manual|Batedor de claras|Colher bailarina|Colher medidora|Xícara medidora|Copo medidor|Funil pequeno|Funil grande|Raspador de massa|Pincel de silicone|Saco de confeitar|Bicos de confeitar|Cortador de biscoito|Carretilha de massa|Rolo de macarrão",3,90,"Importante");
add("Cozinha","🍽️","Prato raso|Prato fundo|Prato de sobremesa|Prato de sopa|Prato infantil|Tigela pequena|Tigela média|Tigela grande|Bowl de cereal|Bowl de preparo|Saladeira|Travessa oval|Travessa retangular|Travessa funda|Petisqueira|Molheira|Manteigueira|Açucareiro|Queijeira|Porta-frios|Porta-ovos de mesa|Porta-guardanapo|Porta-palitos|Paliteiro|Saleiro de mesa|Pimenteiro|Galheteiro|Jarra de água|Jarra de suco|Garrafa de água|Garrafa térmica|Bule|Leiteira de mesa|Caneca|Xícara de café|Xícara de chá|Pires|Copo americano|Copo long drink|Taça de sobremesa|Taça de água|Taça de vinho|Taça de cerveja|Taça de espumante|Canudo reutilizável|Escova para canudo",5,250,"Essencial");
add("Cozinha","🥡","Pote hermético pequeno|Pote hermético médio|Pote hermético grande|Pote de vidro|Pote plástico|Pote para tempero|Pote para açúcar|Pote para café|Pote para arroz|Pote para feijão|Pote para farinha|Pote para macarrão|Pote para biscoito|Pote para mantimentos|Pote para congelador|Pote para micro-ondas|Pote para marmita|Marmita térmica|Garrafa squeeze|Saco zip pequeno|Saco zip grande|Filme plástico|Papel-alumínio|Papel-manteiga|Papel-toalha|Guardanapo de papel|Filtro de café descartável|Forminha de papel|Saquinho para lanche|Prendedor de embalagem|Clips para pacote|Etiqueta para validade|Caneta para etiqueta",3,120,"Importante");
add("Cozinha","🧽","Detergente neutro|Detergente de coco|Esponja dupla face|Esponja macia|Esponja não abrasiva|Bucha vegetal|Palha de aço|Lã de aço fina|Escova de louça|Escova para copos|Escova para garrafas|Escova para canudos|Escova para mamadeira|Rodo de pia|Pano de prato|Pano de copa|Pano multiuso|Pano de microfibra|Pano para secar louça|Escorredor de louça|Tapete escorredor|Porta-detergente|Porta-esponja|Luva de borracha|Lixeira de pia|Saco de lixo pequeno|Saco de lixo médio|Saco de lixo reforçado|Refil de filtro de água|Filtro de papel|Desengordurante de cozinha|Limpa-inox|Limpa-forno|Desincrustante|Álcool 70 para superfícies",3,60,"Essencial");
add("Cozinha","🧂","Sal refinado|Sal grosso|Açúcar|Açúcar mascavo|Adoçante|Arroz|Feijão carioca|Feijão preto|Lentilha|Grão-de-bico|Macarrão|Farinha de trigo|Farinha de mandioca|Farinha de milho|Fubá|Polvilho|Amido de milho|Fermento químico|Fermento biológico|Óleo de soja|Azeite|Vinagre|Café|Chá|Leite|Leite em pó|Molho de tomate|Extrato de tomate|Maionese|Mostarda|Ketchup|Shoyu|Tempero pronto|Alho|Cebola|Pimenta-do-reino|Colorau|Cominho|Orégano|Louro|Canela|Páprica|Caldo em cubo|Bicarbonato de sódio|Coco ralado|Aveia|Granola|Biscoito|Enlatados|Milho em conserva|Ervilha em conserva",3,100,"Essencial");
add("Banheiro","🚿","Papel higiênico|Sabonete em barra|Sabonete líquido|Refil de sabonete|Shampoo|Condicionador|Creme de cabelo|Máscara capilar|Creme dental|Escova de dentes|Refil de escova elétrica|Fio dental|Enxaguante bucal|Desodorante|Aparelho de barbear|Lâmina de barbear|Espuma de barbear|Algodão|Cotonete|Hastes flexíveis|Lenço de papel|Lenço umedecido|Absorvente|Protetor diário|Coletor menstrual|Pente|Escova de cabelo|Elástico de cabelo|Touca de banho|Touca de cabelo|Cortador de unha|Lixa de unha|Pinça|Hidratante corporal|Protetor solar|Repelente",3,100,"Essencial");
add("Banheiro","🧼","Desinfetante sanitário|Limpador de vaso sanitário|Água sanitária|Cloro gel|Desincrustante de banheiro|Limpa-box|Limpa-vidros|Sabão em pó para limpeza|Detergente|Esponja de banheiro|Escova sanitária|Refil de escova sanitária|Desentupidor de vaso|Desentupidor de pia|Rodo de banheiro|Pano de chão|Pano de microfibra|Luvas de limpeza|Balde pequeno|Lixeira com tampa|Saco de lixo de banheiro|Tapete de banheiro|Tapete antiderrapante|Toalha de banho|Toalha de rosto|Toalha de piso|Toalha de lavabo|Roupão|Cortina de box|Forro de cortina|Ganchos de cortina|Porta-papel higiênico|Porta-toalha|Gancho adesivo|Saboneteira|Dispenser de sabonete|Porta-escovas|Copo para escovas|Nicho de box|Prateleira de banheiro|Organizador de banheiro|Cesto de banheiro|Espelho|Lâmpada reserva",3,100,"Essencial");
add("Quarto","🛏️","Colchão|Cama|Base box|Cabeceira|Protetor de colchão|Capa impermeável de colchão|Saia para cama box|Jogo de lençol solteiro|Jogo de lençol casal|Jogo de lençol queen|Lençol de baixo avulso|Lençol de cima avulso|Fronha|Capa de travesseiro|Protetor de travesseiro|Travesseiro|Travesseiro extra|Edredom|Cobertor|Colcha|Manta|Capa de edredom|Almofada|Capa de almofada|Mosquiteiro|Saia de cama|Organizador de cama|Saquinho para roupa de cama|Cabide|Cabide infantil|Cabide para calça|Cabide para saia|Cabide acolchoado|Organizador de gaveta|Colmeia organizadora|Caixa organizadora|Sapateira|Capa para roupa|Saco a vácuo|Cesto de roupa|Cortina blackout|Varão de cortina|Persiana|Tapete de quarto|Abajur|Luminária de leitura|Lâmpada|Extensão elétrica|Filtro de linha|Protetor de tomada",5,700,"Essencial");
add("Sala","🛋️","Sofá|Poltrona|Puff|Rack|Painel de TV|Televisão|Suporte de TV|Mesa de centro|Mesa lateral|Estante|Prateleira|Aparador|Buffet|Tapete|Passadeira|Cortina|Blackout|Varão de cortina|Persiana|Almofada|Capa de almofada|Manta para sofá|Capa de sofá|Pufe baú|Luminária de piso|Abajur|Lâmpada|Quadro|Porta-retrato|Relógio de parede|Espelho decorativo|Vaso|Planta|Cachepô|Cesto organizador|Organizador de controles|Controle remoto universal|Pilha|Bateria|Extensão elétrica|Filtro de linha|Protetor contra surtos|Carregador USB|Cabo HDMI|Cabo de rede|Roteador|Ventilador|Ar-condicionado|Controle de ar-condicionado",5,2500,"Importante");
add("Lavanderia","🧺","Sabão em pó|Sabão líquido|Sabão em barra|Amaciante|Amaciante concentrado|Alvejante sem cloro|Água sanitária|Tira-manchas| tira-manchas em pó|Desinfetante para roupas|Perfume para roupas|Anil|Goma para passar|Vinagre de álcool para roupas|Bicarbonato para roupas|Escova de roupa|Escova para tênis|Escova tira-pelos|Rolo adesivo tira-pelos|Pregador de roupa|Pregador plástico|Pregador de madeira|Cesto de pregadores|Varal de chão|Varal de teto|Varal de parede|Varal retrátil|Cordão para varal|Gancho para varal|Cesto de roupa suja|Cesto de roupa limpa|Cesto para roupa delicada|Saco para lavar sutiã|Saco para roupa delicada|Balde|Bacia|Tanque|Tábua de passar|Ferro de passar|Passadeira a vapor|Capa para tábua|Mop|Refil de mop|Rodo|Vassoura|Pá de lixo|Pano de chão|Pano alvejado|Pano multiuso|Luvas|Cabide|Prendedor de meia|Organizador de lavanderia|Lixeira|Saco de lixo|Máquina de lavar|Mangueira de entrada|Mangueira de saída|Filtro de fiapos|Limpador de máquina|Cesto para produtos",3,500,"Essencial");
add("Lavanderia","🧹","Vassoura de pelo|Vassoura de piaçava|Vassoura de nylon|Vassoura para área externa|Vassoura pequena|Pá de lixo|Pá com cabo|Rodo pequeno|Rodo grande|Mop giratório|Mop spray|Refil de mop|Balde espremedor|Balde|Bacia|Pano de chão|Pano de microfibra|Pano multiuso|Flanela|Pano para vidro|Esponja mágica|Escova de limpeza|Escova de canto|Escova para rejunte|Escova de vaso|Luvas de borracha|Luvas descartáveis|Máscara para limpeza|Pulverizador|Borrifador|Frasco dosador|Espanador|Espanador extensível|Aspirador de pó|Sacos para aspirador|Filtro de aspirador|Limpador multiuso|Desinfetante|Água sanitária|Álcool 70|Álcool perfumado|Detergente|Desengordurante|Limpa-vidros|Limpa-pisos|Limpa-pedras|Limpa-rejunte|Saponáceo|Sapólio|Removedor|Cera para piso|Lustra-móveis|Limpa-inox|Limpa-estofado|Neutralizador de odores|Odorizador de ambiente|Inseticida|Repelente de insetos|Raticida conforme rótulo|Saco de lixo 15 L|Saco de lixo 30 L|Saco de lixo 50 L|Saco de lixo 100 L|Saco reforçado de entulho|Lixeira pequena|Lixeira média|Lixeira grande|Lixeira com pedal|Lixeira para reciclagem|Cesto organizador|Papel toalha|Pano descartável|Refil de rodo",3,120,"Essencial");
add("Ferramentas","🧰","Martelo|Marreta pequena|Jogo de chave de fenda|Chave Phillips|Chave Pozidriv|Jogo de chaves Allen|Chave inglesa|Chave ajustável|Alicate universal|Alicate de corte|Alicate de bico|Alicate de pressão|Trena de 3 m|Trena de 5 m|Nível|Esquadro|Estilete|Lâminas de estilete|Tesoura robusta|Serrote|Arco de serra|Lima|Lixa|Furadeira|Parafusadeira|Brocas para madeira|Brocas para concreto|Brocas para metal|Bits para parafusadeira|Extensão elétrica|Filtro de linha|Adaptador de tomada|Benjamim|Tomada inteligente|Plugue macho|Plugue fêmea|Fita isolante|Fita veda-rosca|Fita dupla face|Fita crepe|Fita silver tape|Cola instantânea|Cola branca|Cola de madeira|Silicone|Pistola de cola quente|Bastão de cola quente|Buchas de parede|Parafusos|Pregos|Ganchos|Abraçadeiras de nylon|Arame|Cadeado|Óleo lubrificante|WD-40 ou similar|Lanterna|Pilhas AA|Pilhas AAA|Bateria 9V|Lâmpada reserva|Escada doméstica|Caixa de ferramentas|Organizador de parafusos|Luvas de proteção|Óculos de proteção|Máscara de proteção|Extintor doméstico|Detector de fumaça|Luz de emergência",5,900,"Importante");
add("Varanda","🪴","Cadeira de varanda|Mesa dobrável|Banco externo|Espreguiçadeira|Rede|Suporte de rede|Varal externo|Vaso pequeno|Vaso grande|Prato para vaso|Cachepô|Terra vegetal|Substrato|Adubo|Fertilizante|Regador|Mangueira|Bico de mangueira|Pulverizador de plantas|Pá de jardinagem|Ancinho pequeno|Tesoura de poda|Luvas de jardinagem|Vassoura externa|Pá de lixo externa|Tapete externo|Capacho|Luminária externa|Lâmpada externa|Extensão externa protegida|Capa para móveis|Tela de proteção|Rede de proteção|Suporte para plantas|Gancho de parede|Repelente de mosquito|Citronela",5,350,"Depois");
add("Entrada","🚪","Capacho|Sapateira|Banco para calçar sapatos|Cabideiro|Gancho de parede|Porta-chaves|Organizador de correspondência|Bandeja para carteira|Espelho de corpo inteiro|Guarda-chuva|Suporte para guarda-chuva|Lixeira pequena|Lâmpada|Campainha|Fechadura|Cópia de chave|Trava de segurança|Olho mágico|Protetor de porta",5,500,"Importante");
add("Escritório","💻","Mesa de trabalho|Cadeira ergonômica|Apoio para pés|Suporte para notebook|Monitor|Suporte de monitor|Teclado|Mouse|Mousepad|Webcam|Headset|Microfone|Luminária de mesa|Filtro de linha|Extensão elétrica|Carregador|Cabo USB-C|Cabo HDMI|Organizador de cabos|Abraçadeira de cabos|Roteador|Papel A4|Caneta|Lápis|Borracha|Apontador|Marca-texto|Tesoura|Grampeador|Grampo|Clips|Fita adesiva|Post-it|Pasta|Envelope|Organizador de mesa|Lixeira|Cadeira extra",5,2000,"Importante");
add("Ferramentas","🏠","Filtro de linha com proteção|Extensão de 3 metros|Extensão de 5 metros|Extensão de 10 metros|Adaptador universal de tomada|Adaptador de tomada 3 pinos|Benjamim certificado|Protetor contra surtos|Protetor de tomada infantil|Lâmpada LED reserva|Lâmpada inteligente|Pilhas recarregáveis|Carregador de pilhas|Power bank|Carregador USB|Cabo USB-C|Cabo Lightning|Cabo micro USB|Fita antiderrapante|Feltro para móveis|Protetor de quina|Protetor de piso|Gancho adesivo|Fita dupla face|Abraçadeira plástica|Organizador de cabos|Cesto organizador|Caixa organizadora|Saco a vácuo|Desumidificador|Antimofo|Repelente|Inseticida|Kit primeiros socorros|Curativos|Gaze|Esparadrapo|Atadura|Termômetro|Lanterna|Luz de emergência|Detector de fumaça|Extintor doméstico|Cadeado reserva|Cópia de chave|Manual de eletrodomésticos|Pasta para documentos|Pilha para controle remoto",5,250,"Importante");
add("Pet e crianças","🐾","Comedouro|Bebedouro|Tapete higiênico|Saco para recolher fezes|Caixa de areia|Areia sanitária|Pá de areia|Caminha pet|Manta pet|Coleira|Guia|Peitoral|Identificação de coleira|Caixa de transporte|Brinquedo pet|Arranhador|Escova pet|Shampoo pet|Ração|Pote hermético para ração|Portão de segurança|Protetor de quina|Trava de armário|Protetor de tomada|Organizador de brinquedos|Cesto de brinquedos|Banheira infantil|Toalha infantil|Lençol infantil|Protetor de berço|Lixeira com tampa|Kit de higiene infantil",5,500,"Importante");
add("Despensa","🥫","Prateleira de despensa|Pote para mantimentos|Pote para grãos|Pote para farinha|Pote para açúcar|Pote para café|Pote para macarrão|Cesto organizador|Organizador empilhável|Porta-temperos|Etiqueta de validade|Caneta permanente|Prendedor de pacote|Saco zip|Papel-alumínio|Filme plástico|Papel manteiga|Papel toalha|Guardanapo|Filtro de café|Água mineral|Arroz|Feijão|Macarrão|Farinha|Açúcar|Sal|Óleo|Azeite|Vinagre|Café|Chá|Leite longa vida|Molho de tomate|Enlatados|Biscoitos|Cereal|Aveia|Fermento|Temperos",3,200,"Essencial");
export const additionalHouseholdCatalog = rows;


// Referências de preço por item: ofertas locais publicadas e faixas estimadas por categoria.
// Preço promocional exato só é usado quando produto/tamanho correspondem à oferta publicada.
export type LocalPriceReference = { low:number; high:number; estimate:number; source:string; validUntil:string };
type PriceBand = { test:RegExp; low:number; high:number; estimate?:number };
const exactLocal: Record<string, LocalPriceReference> = {
  "creme dental": {low:4.99,high:7.79,estimate:6.39,source:"Rondelli Cabrália · Colgate 120g",validUntil:"15/12/2026"},
  "assadeira retangular": {low:21.85,high:21.85,estimate:21.85,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "frigideira": {low:22.90,high:31.90,estimate:27.45,source:"Rondelli Cabrália · Bazar BA (nº 20 a 24)",validUntil:"02/01/2027"},
  "air fryer": {low:199,high:199,estimate:199,source:"Rondelli Cabrália · Bazar BA (Multilaser 3,5L)",validUntil:"02/01/2027"},
  "garrafa térmica": {low:23.85,high:49.90,estimate:37.90,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "jogo de facas": {low:13.95,high:13.95,estimate:13.95,source:"Rondelli Cabrália · Bazar BA (3 peças)",validUntil:"02/01/2027"},
  "faqueiro": {low:29.89,high:29.89,estimate:29.89,source:"Rondelli Cabrália · Bazar BA (16 peças)",validUntil:"02/01/2027"},
  "pote hermético": {low:13.95,high:18.90,estimate:16.42,source:"Rondelli Cabrália · Bazar BA (330 a 600ml)",validUntil:"02/01/2027"},
  "caneca de cerâmica": {low:5.99,high:9.90,estimate:7.99,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "jarra de vidro": {low:13.85,high:14.88,estimate:14.36,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "sanduicheira elétrica": {low:58.85,high:58.85,estimate:58.85,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "jogo de taças": {low:32.99,high:59.90,estimate:44.90,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "jogo de copos": {low:31.90,high:31.90,estimate:31.90,source:"Rondelli Cabrália · Bazar BA (6 unidades)",validUntil:"02/01/2027"},
  "bowl de cerâmica": {low:6.89,high:9.90,estimate:8.40,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "bowl de inox": {low:12.90,high:16.85,estimate:14.88,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"},
  "vasilha com tampa": {low:13.90,high:19.99,estimate:16.89,source:"Rondelli Cabrália · Bazar BA",validUntil:"02/01/2027"}
};
const bands: PriceBand[] = [
  {test:/creme dental|pasta de dente/i,low:4.99,high:17.79},
  {test:/enxaguante bucal/i,low:9.99,high:24.90},
  {test:/papel higi[eê]nico/i,low:8.99,high:35.90},
  {test:/sabonete/i,low:2.49,high:18.90},
  {test:/shampoo|condicionador/i,low:9.90,high:39.90},
  {test:/desodorante/i,low:8.90,high:29.90},
  {test:/fio dental|escova de dentes|cotonete|hastes flex[ií]veis|algod[aã]o/i,low:3.49,high:19.90},
  {test:/absorvente|protetor di[aá]rio/i,low:5.99,high:24.90},
  {test:/hidratante corporal|creme de cabelo|m[aá]scara capilar/i,low:9.90,high:49.90},
  {test:/protetor solar/i,low:29.90,high:89.90},
  {test:/repelente/i,low:12.90,high:39.90},
  {test:/detergente/i,low:1.99,high:4.99},
  {test:/esponja|bucha/i,low:1.49,high:8.99},
  {test:/palha de a[cç]o|l[aã] de a[cç]o/i,low:1.99,high:6.99},
  {test:/saco de lixo/i,low:5.99,high:29.90},
  {test:/papel-toalha|papel toalha|guardanapo/i,low:3.49,high:14.90},
  {test:/[áa]gua sanit[aá]ria|cloro gel/i,low:3.99,high:12.90},
  {test:/desinfetante/i,low:4.49,high:14.90},
  {test:/limpa-|limpador|desengordurante|sapon[aá]ceo|sap[oó]lio|removedor/i,low:5.49,high:24.90},
  {test:/sab[aã]o em p[oó]|sab[aã]o l[ií]quido|lava roupas/i,low:8.99,high:34.90},
  {test:/amaciante/i,low:5.99,high:24.90},
  {test:/alvejante|tira-manchas/i,low:6.99,high:29.90},
  {test:/[áa]lcool 70|[áa]lcool perfumado/i,low:4.99,high:12.90},
  {test:/café/i,low:12.49,high:29.90},
  {test:/arroz/i,low:5.49,high:9.99},
  {test:/feij[aã]o/i,low:5.99,high:10.99},
  {test:/macarr[aã]o/i,low:1.29,high:7.99},
  {test:/leite em p[oó]|leite longa vida|^leite$/i,low:4.49,high:19.90},
  {test:/[óo]leo de soja/i,low:6.49,high:9.99},
  {test:/azeite/i,low:24.90,high:49.90},
  {test:/a[cç][uú]car/i,low:3.99,high:8.99},
  {test:/farinha|fub[aá]|polvilho|amido de milho/i,low:3.49,high:12.90},
  {test:/molho de tomate|extrato de tomate/i,low:1.99,high:6.99},
  {test:/biscoito|cookie|wafer/i,low:1.69,high:9.99},
  {test:/sal refinado|sal grosso/i,low:1.99,high:6.99},
  {test:/vinagre/i,low:2.99,high:9.90},
  {test:/ovo/i,low:12.90,high:24.90},
  {test:/frigideira/i,low:22.90,high:89.90},
  {test:/panela de press[aã]o/i,low:79.90,high:249.90},
  {test:/panela|ca[cç]arola|leiteira|cuscuzeira|forma de|assadeira/i,low:19.90,high:149.90},
  {test:/faca|faqueiro|talher|garfo|colher|concha|escumadeira|esp[aá]tula|pegador/i,low:4.99,high:59.90},
  {test:/prato|tigela|bowl|saladeira|travessa|petisqueira|molheira/i,low:5.99,high:49.90},
  {test:/copo|caneca|x[ií]cara|ta[cç]a|pires/i,low:4.99,high:59.90},
  {test:/pote|vasilha|marmita|garrafa|jarra/i,low:8.90,high:59.90},
  {test:/pano|flanela|microfibra/i,low:3.99,high:24.90},
  {test:/vassoura|rodo|p[aá] de lixo|escova de limpeza/i,low:9.90,high:49.90},
  {test:/balde|bacia/i,low:9.90,high:39.90},
  {test:/mop/i,low:29.90,high:129.90},
  {test:/varal/i,low:29.90,high:199.90},
  {test:/pregador/i,low:4.99,high:19.90},
  {test:/cabide/i,low:2.49,high:29.90},
  {test:/toalha/i,low:9.90,high:69.90},
  {test:/len[çc]ol|fronha|jogo de cama|jogo de len[cç]ol/i,low:19.90,high:199.90},
  {test:/travesseiro/i,low:19.90,high:99.90},
  {test:/edredom|cobertor|colcha|manta/i,low:39.90,high:299.90},
  {test:/cortina|persiana|blackout|var[aã]o/i,low:29.90,high:249.90},
  {test:/tapete|capacho|passadeira/i,low:14.90,high:199.90},
  {test:/lixeira|cesto|caixa organizadora|organizador/i,low:9.90,high:149.90},
  {test:/l[aâ]mpada/i,low:6.90,high:39.90},
  {test:/pilha|bateria/i,low:4.90,high:39.90},
  {test:/extens[aã]o el[eé]trica|filtro de linha|adaptador|benjamim/i,low:9.90,high:89.90},
  {test:/cabo usb|cabo hdmi|cabo de rede|carregador/i,low:9.90,high:99.90},
  {test:/roteador/i,low:99.90,high:399.90},
  {test:/martelo|alicate|chave |trena|estilete|serrote|lixa|fita isolante|fita veda|cola|silicone|buchas|parafuso|prego|cadeado/i,low:5.90,high:99.90},
  {test:/furadeira|parafusadeira/i,low:149.90,high:599.90},
  {test:/escada dom[eé]stica/i,low:99.90,high:399.90},
  {test:/colch[aã]o/i,low:399.90,high:1999.90},
  {test:/sof[aá]|poltrona/i,low:499.90,high:2999.90},
  {test:/geladeira/i,low:1799.90,high:4999.90},
  {test:/fog[aã]o/i,low:599.90,high:1999.90},
  {test:/m[aá]quina de lavar/i,low:1499.90,high:3999.90},
  {test:/televis[aã]o|^tv$/i,low:899.90,high:3499.90},
  {test:/micro-ondas/i,low:399.90,high:999.90},
  {test:/air fryer|fritadeira el[eé]trica/i,low:199,high:699.90},
  {test:/liquidificador/i,low:89.90,high:399.90},
  {test:/ventilador/i,low:99.90,high:399.90},
  {test:/cama|base box|cabeceira/i,low:399.90,high:1999.90},
  {test:/guarda-roupa|c[oô]moda|arm[aá]rio/i,low:199.90,high:1999.90},
  {test:/mesa|cadeira|rack|painel|estante|aparador|buffet|criado-mudo/i,low:79.90,high:1499.90},
  {test:/pet|ra[cç][aã]o|areia sanit[aá]ria|coleira|guia|comedouro|bebedouro/i,low:9.90,high:199.90},
  {test:/vaso|terra vegetal|substrato|adubo|regador|mangueira|jardinagem/i,low:7.90,high:99.90}
];
function normalizePriceName(name:string) {
  return name.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLocaleLowerCase("pt-BR").trim();
}
export function getLocalPriceReference(name:string): LocalPriceReference | null {
  const key=normalizePriceName(name);
  return exactLocal[key] || null;
}
export function catalogPrice(name:string, low:number, high:number) {
  const exact=getLocalPriceReference(name);
  if(exact) return {low:exact.low,high:exact.high,estimate:exact.estimate};
  const key=normalizePriceName(name);
  const rule=bands.find(x=>x.test.test(key));
  if(rule) return {low:rule.low,high:rule.high,estimate:Math.round(((rule.estimate??(rule.low+rule.high)/2))*100)/100};
  const safeLow=Math.max(2,Math.round((low||10)*0.75*100)/100);
  const safeHigh=Math.max(safeLow+5,Math.round((high||40)*0.85*100)/100);
  return {low:safeLow,high:safeHigh,estimate:Math.round(((safeLow+safeHigh)/2)*100)/100};
}

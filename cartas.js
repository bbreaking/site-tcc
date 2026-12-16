// Dados das cartas, extraídos dos arquivos do jogo e das fichas do almanaque.
window.METIS_CARTAS = [
{
"id": "CardAgentesComunitariosDeSaude",
"nome": "Agentes Comunitários de Saúde",
"desc": "Vizinhos treinados visitam as casas e levam o posto até a porta.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
1
],
[
7,
7
]
],
"img": null,
"resumo": "Moradores do próprio bairro, treinados pela saúde pública, visitam casa a casa, acompanham gestantes, crianças e idosos e levam ao posto quem precisa.",
"real": "O Ceará começou com agentes em 1987, para gerar emprego na seca e reduzir a mortalidade infantil. O programa virou nacional em 1991 e chegou a cerca de 204 mil agentes no SUS em 2008.",
"pros": "Cada agente cuida de cerca de 150 famílias e foi recebendo tarefas novas, como registro de dados e casos de violência, sem salário à altura.",
"fontes": [
[
"Agente comunitário de saúde (Wikipédia)",
"https://pt.wikipedia.org/wiki/Agente_comunit%C3%A1rio_de_sa%C3%BAde"
]
]
},
{
"id": "CardAnaliseDeDados",
"nome": "Análise de Dados",
"desc": "Ação livre: até o fim da fase, as cartas na mão (e as que você comprar) mostram o efeito exato. Não gasta a jogada do turno.",
"custo": 6,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 2,
"copias": 1,
"extra": 0,
"efeitos": [],
"img": "AnaliseDeDados",
"resumo": "Cruzar os dados que a prefeitura já tem ajuda a decidir onde agir primeiro, em vez de esperar a reclamação chegar.",
"real": "Chicago passou a usar um modelo estatístico para escolher quais restaurantes inspecionar primeiro e publicou o código aberto do projeto; as infrações graves passaram a ser encontradas dias antes.",
"pros": "Dados incompletos ou enviesados levam a decisões injustas, e a equipe técnica para analisar custa caro.",
"fontes": [
[
"Chicago, food-inspections-evaluation (GitHub)",
"https://github.com/Chicago/food-inspections-evaluation"
]
]
},
{
"id": "CardArborizacaoUrbana",
"nome": "Arborização Urbana",
"desc": "Árvores nas calçadas dão sombra, esfriam a cidade e purificam o ar, resposta direta à ilha de calor urbana.",
"custo": 2,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
2
],
[
5,
5
],
[
7,
2
],
[
8,
1
]
],
"img": "ArborizacaoUrbana",
"resumo": "Árvores sombreiam ruas, reduzem as ilhas de calor e filtram parte da poluição do ar. Uma rua arborizada pode ficar vários graus mais fresca que uma rua sem sombra.",
"real": "Estudos reunidos sobre florestas urbanas estimam que cada 1% a mais de cobertura de copas reduz a temperatura do ar entre 0,04 °C e 0,2 °C.",
"pros": "Árvores levam anos para crescer, pedem poda e manutenção, e a espécie errada quebra calçadas e fios.",
"fontes": [
[
"Urban forest (Wikipedia)",
"https://en.wikipedia.org/wiki/Urban_forest"
],
[
"Urban heat island (Wikipedia)",
"https://en.wikipedia.org/wiki/Urban_heat_island"
]
]
},
{
"id": "CardAssistenteMunicipalPorIA",
"nome": "Assistente Municipal por IA",
"desc": "Um assistente de inteligência artificial responde dúvida de morador a qualquer hora, sem fila nem protocolo. Tecnologia real: o chatbot MyCity, de Nova York, caso real e documentado de a IA errar orientação legal pra pequenos empresários, lembrando que automatizar atendimento tem risco.",
"custo": 3,
"nivel": 3,
"baralho": 3,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
3
],
[
2,
-1
],
[
3,
-1
],
[
4,
9
],
[
8,
1
]
],
"img": "AssistenteMunicipalPorIA",
"resumo": "Assistentes com inteligência artificial respondem dúvidas dos moradores a qualquer hora e aliviam o atendimento.",
"real": "Em 2024, o jornal The Markup mostrou que o chatbot MyCity, de Nova York, orientava empresários a descumprir leis da própria cidade.",
"pros": "Respostas erradas podem prejudicar quem confia nelas, e é preciso definir quem responde pelo erro.",
"fontes": [
[
"The Markup (2024)",
"https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law"
]
]
},
{
"id": "CardAumentoDeImpostos",
"nome": "Aumento de Impostos",
"desc": "Caixa cheio, povo insatisfeito.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
7
],
[
2,
-1
],
[
3,
-2
]
],
"img": "AumentoDeImpostos",
"resumo": "O município arrecada principalmente o IPTU, sobre imóveis, e o ISS, sobre serviços. Subir esses impostos aumenta o caixa, mas pesa no bolso de moradores e empresas.",
"real": "O Estatuto da Cidade, de 2001, permite o IPTU progressivo no tempo: o imposto sobe ano a ano para terrenos vazios que não cumprem sua função social.",
"pros": "Imposto alto é impopular e pode afastar empresas; mal desenhado, pesa mais sobre os mais pobres.",
"fontes": [
[
"Estatuto da Cidade, Lei 10.257/2001 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10257.htm"
]
]
},
{
"id": "CardBairroDe15Minutos",
"nome": "Bairro de 15 Minutos",
"desc": "Serviços do dia a dia a uma caminhada de casa.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
1
],
[
5,
2
],
[
7,
1
],
[
8,
4
]
],
"img": null,
"resumo": "Escola, posto, mercado, trabalho e lazer a até 15 minutos de casa, a pé ou de bicicleta: menos deslocamento, menos trânsito e menos combustível gasto.",
"real": "Carlos Moreno propôs a cidade de 15 minutos em 2016, e Anne Hidalgo fez dela promessa de campanha em Paris, em 2020, com pátios de escola abertos ao público, árvores e ciclovias.",
"pros": "Bairro bom de viver tende a encarecer e expulsar quem paga aluguel, e a ideia funciona pior na periferia espalhada, onde faltam comércio e serviços.",
"fontes": [
[
"15-minute city (Wikipedia)",
"https://en.wikipedia.org/wiki/15-minute_city"
]
]
},
{
"id": "CardBancoComunitario",
"nome": "Banco Comunitário",
"desc": "Crédito pequeno e moeda social fazem o dinheiro girar no bairro.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
5
],
[
2,
1
]
],
"img": null,
"resumo": "Um banco do próprio bairro empresta pouco e cobra pouco, e uma moeda social faz o dinheiro circular no comércio local em vez de sair da cidade.",
"real": "O Banco Palmas foi criado em 1998 pela associação de moradores do Conjunto Palmeira, em Fortaleza. Os vizinhos garantem o empréstimo, e a moeda palma vale um real no comércio do bairro.",
"pros": "A moeda social só vale dentro do bairro, o banco depende de voluntários e parcerias para continuar, e o crédito é pequeno perto de um banco comum.",
"fontes": [
[
"Banco Palmas (Wikipedia)",
"https://en.wikipedia.org/wiki/Banco_Palmas"
]
]
},
{
"id": "CardBemViver",
"nome": "Bem Viver",
"desc": "A cidade mede o sucesso pela vida em comunidade e pela natureza.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
3
],
[
3,
-1
],
[
4,
-1
],
[
5,
4
],
[
7,
3
]
],
"img": null,
"resumo": "A cidade mede o sucesso pela vida em comunidade e pela natureza preservada, não pelo crescimento, e deixa em segundo plano a corrida por inovação.",
"real": "A Constituição do Equador, de 2008, fala em alcançar o buen vivir, o sumak kawsay, em harmonia com a natureza, e a da Bolívia, de 2009, põe o viver bem entre os seus princípios.",
"pros": "Os dois países seguiram pagando programas sociais com a exportação de petróleo, gás e minérios, o que mostra a distância entre o princípio escrito e a economia real.",
"fontes": [
[
"Buen vivir (Wikipedia)",
"https://en.wikipedia.org/wiki/Buen_vivir"
],
[
"Sumak kawsay (Wikipedia)",
"https://en.wikipedia.org/wiki/Sumak_kawsay"
]
]
},
{
"id": "CardBiodigestorComunitario",
"nome": "Biodigestor Comunitário",
"desc": "Restos de comida e esterco viram biogás e adubo.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-1
],
[
1,
4
],
[
5,
2
],
[
7,
1
]
],
"img": null,
"resumo": "Restos de comida e esterco fermentam num tanque fechado e viram biogás para cozinhar e gerar energia, e o que sobra vira adubo para hortas e lavouras.",
"real": "A Índia mantém um programa nacional de biogás desde 1981, com cerca de 5 milhões de biodigestores domésticos, e a China tinha cerca de 28 milhões funcionando em 2008.",
"pros": "O biodigestor precisa de manutenção e de gente treinada: nas campanhas chinesas dos anos 1970, muitos foram construídos às pressas e funcionaram mal.",
"fontes": [
[
"Energetica India, programa nacional de biogás (2018)",
"https://www.energetica-india.net/news/under-the-nbmmp-about-496-lakh-household-size-biogas-plants-have-been-installed"
],
[
"Biogas Technology in China (energypedia)",
"https://energypedia.info/wiki/Biogas_Technology_in_China"
]
]
},
{
"id": "CardCampanhaDeVacinacao",
"nome": "Campanha de Vacinação",
"desc": "Mutirão de imunização em todos os bairros.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
3,
1
],
[
7,
6
]
],
"img": "CampanhaDeVacinacao",
"resumo": "Vacinar em massa protege quem toma a vacina e também quem não pode tomar, porque o vírus passa a circular menos.",
"real": "O Programa Nacional de Imunizações, criado em 1973, levou o Brasil a eliminar a poliomielite e oferece dezenas de vacinas de graça pelo SUS.",
"pros": "Campanhas exigem cadeia de frio, equipes e comunicação contínua; a desinformação faz a cobertura cair.",
"fontes": [
[
"Programa Nacional de Imunizações (Wikipédia)",
"https://pt.wikipedia.org/wiki/Programa_Nacional_de_Imuniza%C3%A7%C3%B5es"
],
[
"Vacinação (Ministério da Saúde)",
"https://www.gov.br/saude/pt-br/vacinacao"
]
]
},
{
"id": "CardCapturaDeCarbonoUrbana",
"nome": "Captura de Carbono Urbana",
"desc": "Máquinas sugam CO2 direto do ar e o enterram no subsolo. Tecnologia real: a planta Orca da Climeworks, na Islândia, a primeira captura direta de carbono em escala comercial do mundo, cara e faminta por energia, mas tira carbono do ar de verdade.",
"custo": 0,
"nivel": 3,
"baralho": 1,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-6
],
[
1,
-3
],
[
4,
11
],
[
5,
13
],
[
7,
1
]
],
"img": "CapturaDeCarbonoUrbana",
"resumo": "A captura direta do ar usa filtros e energia para tirar gás carbônico da atmosfera e guardá-lo no subsolo.",
"real": "A usina Orca, da Climeworks, ligada em 2021 na Islândia, captura até cerca de 4 mil toneladas de CO2 por ano, uma fração mínima das emissões mundiais.",
"pros": "O custo por tonelada é muito alto, a tecnologia gasta muita energia, e ela não substitui cortar as emissões.",
"fontes": [
[
"Orca (Wikipedia)",
"https://en.wikipedia.org/wiki/Orca_(carbon_capture_plant)"
],
[
"Climeworks (Wikipedia)",
"https://en.wikipedia.org/wiki/Climeworks"
]
]
},
{
"id": "CardCentralDeMonitoramento",
"nome": "Central de Monitoramento",
"desc": "Câmeras integradas e resposta rápida.",
"custo": 2,
"nivel": 2,
"baralho": 0,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
-2
],
[
2,
8
],
[
4,
5
],
[
8,
1
]
],
"img": "CentralDeMonitoramento",
"resumo": "Uma central reúne câmeras, sensores e equipes de vários órgãos para acompanhar a cidade em tempo real e coordenar respostas.",
"real": "O Centro de Operações Rio foi inaugurado em 2010, depois de chuvas que mataram dezenas de pessoas, para prever e coordenar a resposta a emergências.",
"pros": "Custa caro, levanta questões de privacidade e só funciona se os órgãos realmente compartilharem dados.",
"fontes": [
[
"Centro de Operações Rio (Wikipédia)",
"https://pt.wikipedia.org/wiki/Centro_de_Opera%C3%A7%C3%B5es_Rio"
],
[
"COR.Rio",
"https://cor.rio/"
]
]
},
{
"id": "CardCentroCultural",
"nome": "Centro Cultural",
"desc": "Cultura como política pública.",
"custo": 0,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
-1
],
[
2,
2
],
[
3,
2
],
[
4,
4
],
[
7,
1
]
],
"img": "CentroCultural",
"resumo": "Centros culturais oferecem arte, esporte e convivência gratuitos e viram ponto de encontro do bairro.",
"real": "O Sesc Pompeia, em São Paulo, projetado por Lina Bo Bardi numa antiga fábrica, é um dos centros culturais mais usados e estudados do país.",
"pros": "O custo maior não é a obra, é a programação e a manutenção de todos os anos.",
"fontes": [
[
"Sesc Pompeia (Wikipédia)",
"https://pt.wikipedia.org/wiki/Sesc_Pomp%C3%A9ia"
]
]
},
{
"id": "CardCiclovias",
"nome": "Ciclovias",
"desc": "Malha ciclável integrada ao transporte público.",
"custo": 3,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
3,
1
],
[
4,
2
],
[
5,
3
],
[
7,
3
],
[
8,
5
]
],
"img": "Ciclovias",
"resumo": "Ciclovias protegidas tornam a bicicleta segura para o dia a dia, um transporte barato, sem emissão e bom para a saúde.",
"real": "Bogotá fecha ruas para carros aos domingos desde 1974 na Ciclovía, que reúne centenas de milhares de pessoas, e construiu uma grande rede de ciclorrotas.",
"pros": "Ciclovias tiram espaço de carros e vagas, o que gera resistência, e trechos soltos sem rede contínua são pouco usados.",
"fontes": [
[
"Ciclovía (Wikipedia)",
"https://en.wikipedia.org/wiki/Ciclov%C3%ADa"
]
]
},
{
"id": "CardCidadeJardim",
"nome": "Cidade-Jardim",
"desc": "Bairros de baixa densidade cercados por um cinturão verde.",
"custo": 2,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
1
],
[
3,
-2
],
[
5,
7
],
[
7,
2
],
[
8,
1
]
],
"img": null,
"resumo": "Bairros espaçosos, com casas, trabalho e campo lado a lado e um cinturão verde em volta que impede a mancha urbana de crescer sem limite.",
"real": "Ebenezer Howard propôs a cidade-jardim em 1898, e Letchworth, na Inglaterra, começou a ser construída em 1903. Bairros como o Jardim América, em São Paulo, seguiram a ideia.",
"pros": "Baixa densidade põe menos gente por área, encarece a infraestrutura e o transporte, e as casas de Letchworth acabaram caras demais para os operários.",
"fontes": [
[
"Garden city movement (Wikipedia)",
"https://en.wikipedia.org/wiki/Garden_city_movement"
],
[
"Letchworth (Wikipedia)",
"https://en.wikipedia.org/wiki/Letchworth"
]
]
},
{
"id": "CardColetaSeletiva",
"nome": "Coleta Seletiva",
"desc": "Reciclagem estruturada em toda a malha urbana.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
-1
],
[
4,
2
],
[
5,
5
],
[
7,
2
]
],
"img": "ColetaSeletiva",
"resumo": "Separar o lixo reciclável do orgânico reduz o que vai para o aterro e gera renda com a venda de materiais.",
"real": "A Política Nacional de Resíduos Sólidos, de 2010, obriga os municípios a planejar a gestão do lixo e prevê a inclusão das cooperativas de catadores.",
"pros": "A coleta separada custa mais que a comum, o preço dos recicláveis oscila e o programa depende da adesão dos moradores.",
"fontes": [
[
"Lei 12.305/2010 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12305.htm"
]
]
},
{
"id": "CardCompostagemUrbanaEmLargaEscala",
"nome": "Compostagem Urbana em Larga Escala",
"desc": "Coleta separada de orgânicos vira composto em vez de lixo de aterro. Programa real: a coleta obrigatória de orgânicos de San Francisco, uma das pioneiras do mundo nesse modelo.",
"custo": 0,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
1
],
[
4,
2
],
[
5,
5
],
[
7,
1
]
],
"img": "CompostagemUrbanaEmLargaEscala",
"resumo": "Restos de comida e poda viram adubo em vez de ir para o aterro, onde apodreceriam soltando metano.",
"real": "San Francisco tornou obrigatória em 2009 a separação de recicláveis e de orgânicos para compostagem em casas e empresas.",
"pros": "Exige separação correta na fonte, coleta própria e pátios de compostagem longe de casas, por causa do cheiro.",
"fontes": [
[
"San Francisco Mandatory Recycling and Composting Ordinance (Wikipedia)",
"https://en.wikipedia.org/wiki/San_Francisco_Mandatory_Recycling_and_Composting_Ordinance"
]
]
},
{
"id": "CardConjuntoHabitacional",
"nome": "Conjunto Habitacional",
"desc": "Mais moradia, mais pessoas, mais demanda por serviços.",
"custo": 0,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
-2
],
[
2,
-2
],
[
3,
14
],
[
5,
-1
],
[
8,
-2
]
],
"img": "ConjuntoHabitacional",
"resumo": "Construir moradia popular em escala reduz o déficit habitacional e tira famílias de áreas de risco.",
"real": "O programa Minha Casa, Minha Vida, lançado em 2009, financiou milhões de moradias no Brasil.",
"pros": "Conjuntos longe do centro, sem emprego, transporte e serviços por perto, criam periferias isoladas.",
"fontes": [
[
"Programa Minha Casa, Minha Vida (Wikipédia)",
"https://pt.wikipedia.org/wiki/Programa_Minha_Casa,_Minha_Vida"
]
]
},
{
"id": "CardDronesDeEntregaUrbana",
"nome": "Drones de Entrega Urbana",
"desc": "Frota de drones entrega encomenda pela cidade, sem caminhão nem motorista. Tecnologia real: os programas Wing (Alphabet) e Amazon Prime Air, já operando entregas comerciais, mas ruído, privacidade e segurança do espaço aéreo urbano ainda dividem opinião.",
"custo": 3,
"nivel": 3,
"baralho": 3,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
4
],
[
1,
-1
],
[
2,
-2
],
[
3,
-1
],
[
4,
5
],
[
5,
1
],
[
8,
6
]
],
"img": "DronesDeEntregaUrbana",
"resumo": "Drones entregam pacotes pequenos pelo ar, sem enfrentar o trânsito.",
"real": "A Zipline começou em 2016 a levar bolsas de sangue por drone a hospitais de Ruanda e depois expandiu para outros países.",
"pros": "Drones fazem barulho, levantam questões de privacidade e segurança aérea e tiram empregos de entregadores.",
"fontes": [
[
"Zipline (Wikipedia)",
"https://en.wikipedia.org/wiki/Zipline_(drone_delivery)"
]
]
},
{
"id": "CardEscolaTecnica",
"nome": "Escola Técnica",
"desc": "Forma mão de obra e abre caminho para tecnologia. Investimento em educação também melhora a sustentabilidade do currículo e a autoestima da comunidade.",
"custo": 2,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
1
],
[
3,
1
],
[
4,
8
],
[
5,
2
]
],
"img": "EscolaTecnica",
"resumo": "O ensino técnico forma profissionais em poucos anos para as funções que a economia local procura.",
"real": "O Centro Paula Souza, criado em 1969, mantém as Etecs e Fatecs de São Paulo; desde 2008, os Institutos Federais levam ensino técnico gratuito a centenas de cidades.",
"pros": "Os cursos precisam acompanhar o mercado de trabalho, e sem emprego local os formados vão embora.",
"fontes": [
[
"Centro Paula Souza (Wikipédia)",
"https://pt.wikipedia.org/wiki/Centro_Paula_Souza"
],
[
"Lei 11.892/2008, Institutos Federais (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11892.htm"
]
]
},
{
"id": "CardFazendaVerticalUrbana",
"nome": "Fazenda Vertical Urbana",
"desc": "Fazendas verticais cultivam alimento dentro da cidade, empilhado em camadas sob luz artificial. Tecnologia real (empresas como AeroFarms e Plenty, e o pioneiro Sky Greens em Singapura), produz muita comida perto de casa, mas consome bastante energia.",
"custo": 0,
"nivel": 2,
"baralho": 1,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-5
],
[
1,
-4
],
[
3,
2
],
[
4,
5
],
[
5,
10
],
[
7,
5
]
],
"img": "FazendaVerticalUrbana",
"resumo": "Fazendas verticais cultivam verduras em prateleiras empilhadas, com luz artificial e pouca água, dentro da cidade.",
"real": "A AeroFarms, nos Estados Unidos, foi uma das maiores do setor e pediu recuperação judicial em 2023, pressionada pelo custo de energia.",
"pros": "A luz artificial gasta muita eletricidade, e o modelo só se paga com produtos de alto valor.",
"fontes": [
[
"AeroFarms (Wikipedia)",
"https://en.wikipedia.org/wiki/AeroFarms"
]
]
},
{
"id": "CardFeiraLivre",
"nome": "Feira Livre",
"desc": "Comércio local barato e vida nas ruas.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
3
],
[
2,
1
],
[
3,
1
],
[
5,
1
],
[
7,
1
],
[
8,
-1
]
],
"img": "FeiraLivre",
"resumo": "A feira livre leva comida fresca ao bairro, apoia pequenos produtores e movimenta a rua.",
"real": "As feiras de rua fazem parte da rotina de cidades brasileiras como São Paulo, onde ocupam ruas diferentes em cada dia da semana.",
"pros": "A feira fecha a rua, gera lixo e exige limpeza logo depois, e pode competir com o comércio fixo.",
"fontes": [
[
"Feira livre (Wikipédia)",
"https://pt.wikipedia.org/wiki/Feira_livre"
]
]
},
{
"id": "CardGemeoDigitalDaCidade",
"nome": "Gêmeo Digital da Cidade",
"desc": "Simulação em tempo real de toda a cidade.",
"custo": 7,
"nivel": 3,
"baralho": 3,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
1,
3
],
[
2,
4
],
[
3,
1
],
[
4,
10
],
[
5,
3
],
[
7,
3
],
[
8,
3
]
],
"img": "GemeoDigitalDaCidade",
"resumo": "Um gêmeo digital é um modelo 3D da cidade alimentado por dados reais, usado para simular obras, trânsito e enchentes antes de decidir.",
"real": "O Virtual Singapore é um modelo 3D detalhado de todo o país, criado pelo governo de Singapura para planejamento e pesquisa.",
"pros": "Manter o modelo atualizado custa caro, e simulações bonitas podem dar falsa confiança nas decisões.",
"fontes": [
[
"Virtual Singapore (Wikipedia)",
"https://en.wikipedia.org/wiki/Virtual_Singapore"
]
]
},
{
"id": "CardHabitacaoModularVerde",
"nome": "Habitação Modular Verde",
"desc": "Moradia rápida, barata e de baixo impacto.",
"custo": 4,
"nivel": 3,
"baralho": 1,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
2,
1
],
[
3,
9
],
[
4,
8
],
[
5,
5
],
[
7,
2
],
[
8,
1
]
],
"img": "HabitacaoModularVerde",
"resumo": "Casas e prédios montados com módulos feitos em fábrica ficam prontos mais rápido e desperdiçam menos material que a obra tradicional.",
"real": "A construção pré-fabricada é usada há décadas em vários países, e estudos de ciclo de vida comparam o seu impacto ambiental com o da obra no local.",
"pros": "Transportar os módulos é difícil, as opções de projeto são mais padronizadas e é preciso ter fábricas por perto.",
"fontes": [
[
"Prefabricated building (Wikipedia)",
"https://en.wikipedia.org/wiki/Prefabricated_building"
]
]
},
{
"id": "CardHortasComunitarias",
"nome": "Hortas Comunitárias",
"desc": "Terrenos vazios viram hortas cuidadas pelos vizinhos.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-1
],
[
2,
1
],
[
5,
5
],
[
7,
3
]
],
"img": null,
"resumo": "Moradores transformam terrenos vazios em hortas e dividem a colheita: mais verde, comida fresca perto de casa e vizinhança reunida.",
"real": "Rosário, na Argentina, lançou em 2002, depois da crise de 2001, um programa municipal que transforma terrenos vazios em hortas ecológicas de famílias pobres, que vendem a colheita em feiras.",
"pros": "Hortas precisam de gente que cuide delas toda semana e de terreno garantido: quando o dono do lote ou a prefeitura muda de ideia, a horta some.",
"fontes": [
[
"UCLG, Agricultura urbana e inclusión social, Rosario",
"https://www.uclg-cisdp.org/sites/default/files/observatory/files/2021-06/Rosario_ES.pdf"
]
]
},
{
"id": "CardHospitalRegional",
"nome": "Hospital Regional",
"desc": "Alta complexidade, alto custo de manutenção.",
"custo": 2,
"nivel": 1,
"baralho": 0,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-6
],
[
1,
-2
],
[
3,
2
],
[
4,
3
],
[
7,
9
]
],
"img": "HospitalRegional",
"resumo": "Um hospital regional concentra cirurgias, UTI e especialistas que municípios pequenos não conseguiriam manter sozinhos.",
"real": "A Lei 8.080, de 1990, organiza o SUS de forma regionalizada: cidades vizinhas dividem hospitais e se organizam, muitas vezes, em consórcios.",
"pros": "Manter um hospital custa por ano boa parte do que custou construí-lo, e pacientes de longe dependem de transporte.",
"fontes": [
[
"Lei 8.080/1990 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/leis/l8080.htm"
]
]
},
{
"id": "CardIluminacaoLED",
"nome": "Iluminação LED",
"desc": "Ruas mais claras gastando menos energia.",
"custo": 2,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
3
],
[
2,
4
],
[
4,
3
],
[
5,
2
],
[
8,
1
]
],
"img": "IluminacaoLED",
"resumo": "Lâmpadas LED gastam menos energia e duram muito mais que as de vapor de sódio da iluminação pública antiga, e ruas bem iluminadas parecem e são mais seguras.",
"real": "Muitas cidades brasileiras contrataram parcerias público-privadas para trocar a iluminação por LED, pagando a troca com a economia de energia.",
"pros": "A troca exige investimento alto no começo, e luz branca forte demais aumenta a poluição luminosa.",
"fontes": [
[
"US DOE, Solid-State Lighting",
"https://www.energy.gov/eere/ssl/solid-state-lighting"
],
[
"Lei 11.079/2004, PPPs (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11079.htm"
]
]
},
{
"id": "CardIncubadoraDeStartups",
"nome": "Incubadora de Startups",
"desc": "Ecossistema de inovação atrai investimento.",
"custo": 4,
"nivel": 1,
"baralho": 3,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
4
],
[
1,
-1
],
[
3,
1
],
[
4,
8
]
],
"img": "IncubadoraDeStartups",
"resumo": "Incubadoras oferecem espaço, mentoria e contatos para empresas nascentes de tecnologia nos primeiros anos.",
"real": "O Cietec, incubadora ligada à USP em São Paulo, já apoiou centenas de empresas de base tecnológica.",
"pros": "A maioria das startups fecha, e o retorno em empregos e impostos demora anos.",
"fontes": [
[
"Cietec",
"https://www.cietec.org.br/"
]
]
},
{
"id": "CardLinhaDeOnibus",
"nome": "Linha de Ônibus",
"desc": "Corredor de ônibus conecta a periferia ao centro.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
-1
],
[
3,
1
],
[
5,
-1
],
[
8,
7
]
],
"img": "LinhaDeOnibus",
"resumo": "Uma linha de ônibus nova liga bairros a empregos e serviços e tira carros das ruas.",
"real": "Curitiba implantou em 1974 as canaletas exclusivas para ônibus, origem do BRT; o sistema integra linhas e tarifa em toda a região.",
"pros": "Ônibus precisam de subsídio para manter a tarifa acessível, e linhas lotadas ou lentas perdem passageiros para o carro.",
"fontes": [
[
"Rede Integrada de Transporte (Wikipédia)",
"https://pt.wikipedia.org/wiki/Rede_Integrada_de_Transporte"
]
]
},
{
"id": "CardManufaturaAvancada40",
"nome": "Manufatura Avançada 4.0",
"desc": "Fábricas conectadas por sensores se ajustam sozinhas, sem parar a linha de produção. Conceito real: a iniciativa alemã Industrie 4.0, referência mundial de manufatura avançada, produtividade alta, pressão ambiental junto.",
"custo": 3,
"nivel": 3,
"baralho": 2,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
14
],
[
1,
-3
],
[
3,
1
],
[
4,
15
],
[
5,
-5
],
[
7,
-2
]
],
"img": "ManufaturaAvancada40",
"resumo": "Na Indústria 4.0, máquinas conectadas trocam dados e se ajustam sozinhas, produzindo mais com menos desperdício.",
"real": "O termo Industrie 4.0 surgiu na Alemanha, apresentado na feira de Hannover em 2011, como estratégia industrial do país.",
"pros": "Exige investimento alto, reduz vagas de baixa qualificação e aumenta o risco de ataques cibernéticos às fábricas.",
"fontes": [
[
"Fourth Industrial Revolution (Wikipedia)",
"https://en.wikipedia.org/wiki/Fourth_Industrial_Revolution"
]
]
},
{
"id": "CardManutencaoPreditivaComIA",
"nome": "Manutenção Preditiva com IA",
"desc": "Sensores e algoritmos preveem falha em tubulação, rede elétrica ou pavimento antes que ela aconteça. Prática real de manutenção preditiva com IA, cada vez mais usada por concessionárias de água e energia, economiza reparo emergencial, mas reduz postos de manutenção manual.",
"custo": 3,
"nivel": 2,
"baralho": 3,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
2
],
[
2,
-1
],
[
3,
-1
],
[
4,
9
],
[
5,
2
],
[
8,
1
]
],
"img": "ManutencaoPreditivaComIA",
"resumo": "Sensores medem vibração, temperatura e desgaste, e algoritmos avisam antes de uma bomba, ponte ou trem falhar.",
"real": "A manutenção preditiva já é comum em ferrovias, aviação e redes de água, e pesquisas recentes a combinam com gêmeos digitais para logística urbana.",
"pros": "Exige sensores, dados históricos e equipe especializada, e alarmes falsos geram desconfiança.",
"fontes": [
[
"Predictive maintenance (Wikipedia)",
"https://en.wikipedia.org/wiki/Predictive_maintenance"
],
[
"Fatorachian et al. (2025), Smart Cities",
"https://doi.org/10.3390/smartcities8020056"
]
]
},
{
"id": "CardManutencaoPreventivaDeFachadas",
"nome": "Manutenção Preventiva de Fachadas",
"desc": "Fachada limpa, iluminação em dia: ambiente cuidado desestimula o crime antes que ele comece (teoria das janelas quebradas).",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
5
],
[
5,
1
]
],
"img": "ManutencaoPreventivaDeFachadas",
"resumo": "Pela teoria das janelas quebradas, de Wilson e Kelling (1982), sinais de abandono, como pichação e vidros quebrados, estimulam mais desordem e pequenos crimes.",
"real": "Nova York adotou a ideia nos anos 1990; os estudos posteriores mostram efeito modesto e discutem quanto da queda do crime veio dela.",
"pros": "A evidência é mista, e quando a teoria vira policiamento agressivo de pequenas infrações gera abusos contra os mais pobres.",
"fontes": [
[
"Teoria das janelas quebradas (Wikipédia)",
"https://pt.wikipedia.org/wiki/Teoria_das_janelas_quebradas"
],
[
"Broken windows theory (Wikipedia)",
"https://en.wikipedia.org/wiki/Broken_windows_theory"
]
]
},
{
"id": "CardMercadoDeCreditosDeCarbonoIndustrial",
"nome": "Mercado de Créditos de Carbono Industrial",
"desc": "Empresas compram e vendem permissão de emitir carbono entre si. Modelo real: o mercado europeu EU ETS e o de Califórnia, move muito dinheiro, mas a crítica documentada e conhecida: crédito de compensação nem sempre significa poluição a menos de verdade.",
"custo": 1,
"nivel": 3,
"baralho": 2,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
9
],
[
4,
9
],
[
5,
-3
],
[
7,
-2
]
],
"img": "MercadoDeCreditosDeCarbonoIndustrial",
"resumo": "Num mercado de carbono, o governo limita as emissões totais e as empresas compram e vendem permissões para emitir.",
"real": "O mercado europeu de emissões funciona desde 2005; o Brasil criou o seu, o Sistema Brasileiro de Comércio de Emissões, pela Lei 15.042 de 2024.",
"pros": "Com preço baixo ou créditos de compensação duvidosos, as emissões não caem de verdade.",
"fontes": [
[
"EU Emissions Trading System (Wikipedia)",
"https://en.wikipedia.org/wiki/European_Union_Emissions_Trading_System"
],
[
"Lei 15.042/2024 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l15042.htm"
]
]
},
{
"id": "CardMobilidadeAutonoma",
"nome": "Mobilidade Autônoma",
"desc": "Frota autônoma sob demanda integrada ao VLT.",
"custo": 7,
"nivel": 3,
"baralho": 3,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
2
],
[
1,
-2
],
[
2,
2
],
[
3,
2
],
[
4,
8
],
[
5,
4
],
[
7,
2
],
[
8,
10
]
],
"img": "MobilidadeAutonoma",
"resumo": "Carros que dirigem sozinhos prometem menos acidentes por falha humana e mais tempo livre para os passageiros.",
"real": "A Waymo começou em 2020 a oferecer em Phoenix, nos Estados Unidos, corridas de táxi sem motorista abertas ao público.",
"pros": "Acidentes ainda acontecem, motoristas perdem emprego, e viagens mais fáceis podem aumentar o trânsito.",
"fontes": [
[
"Waymo (Wikipedia)",
"https://en.wikipedia.org/wiki/Waymo"
]
]
},
{
"id": "CardMutiraoHabitacional",
"nome": "Mutirão Habitacional",
"desc": "Famílias constroem as próprias casas com apoio da prefeitura.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-1
],
[
1,
-1
],
[
2,
4
],
[
3,
4
],
[
7,
1
]
],
"img": null,
"resumo": "Famílias organizadas constroem juntas as próprias casas, com projeto, terreno e material pagos pelo poder público e decisões tomadas em assembleia.",
"real": "Na gestão de Luiza Erundina em São Paulo (1989 a 1992), cerca de 8 mil moradias foram erguidas em mutirão autogerido, com as famílias cuidando da obra e do dinheiro.",
"pros": "A obra é mais lenta, pede trabalho voluntário nos fins de semana e apoio técnico, e em São Paulo muitas famílias ficaram anos sem o documento do imóvel.",
"fontes": [
[
"Câmara Municipal de São Paulo, mutirões de autogestão (2013)",
"https://www.saopaulo.sp.leg.br/blog/movimentos-sociais-querem-a-volta-dos-mutiroes-de-autogestao/"
]
]
},
{
"id": "CardOnibusAutonomosEmCorredorPiloto",
"nome": "Ônibus Autônomos em Corredor Piloto",
"desc": "Ônibus sem motorista rodam numa rota fixa e protegida, ainda em fase piloto. Tecnologia real (veículos como o Navya Autonom Shuttle), já testada em cidades como Lyon e Cingapura, mas a segurança de rodar sem motorista humano ainda gera debate.",
"custo": 2,
"nivel": 2,
"baralho": 3,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-4
],
[
1,
-1
],
[
2,
-2
],
[
3,
-1
],
[
4,
6
],
[
5,
1
],
[
8,
9
]
],
"img": "OnibusAutonomosEmCorredorPiloto",
"resumo": "Micro-ônibus sem motorista circulam devagar em trajetos curtos e controlados, como testes para o transporte autônomo.",
"real": "A francesa Navya colocou micro-ônibus autônomos em teste em Lyon a partir de 2016 e depois em várias outras cidades.",
"pros": "Os veículos ainda andam devagar, muitas vezes com um operador a bordo, e o custo por passageiro é alto.",
"fontes": [
[
"Navya (Wikipedia)",
"https://en.wikipedia.org/wiki/Navya"
]
]
},
{
"id": "CardOrcamentoParticipativo",
"nome": "Orçamento Participativo",
"desc": "A população decide parte do orçamento da cidade, modelo nascido em Porto Alegre e hoje replicado no mundo todo.",
"custo": 0,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-1
],
[
4,
4
]
],
"img": "OrcamentoParticipativo",
"resumo": "No orçamento participativo, os moradores votam em assembleias de bairro em quais obras parte do dinheiro da prefeitura será gasta.",
"real": "Porto Alegre criou o orçamento participativo em 1989; a ideia foi copiada por milhares de cidades no mundo.",
"pros": "A participação costuma ser desigual entre bairros e grupos, o processo é lento e perde força quando a prefeitura não cumpre o que foi votado.",
"fontes": [
[
"Orçamento participativo (Wikipédia)",
"https://pt.wikipedia.org/wiki/Or%C3%A7amento_participativo"
]
]
},
{
"id": "CardParceriaPublicoPrivadaDeInfraestrutura",
"nome": "Parceria Público-Privada de Infraestrutura",
"desc": "Capital privado financia e opera a obra pública, em troca de um contrato de longo prazo. Modelo real de parceria público-privada (PPP), amplamente usado em rodovias, portos e saneamento, acelera o investimento, mas a lógica de lucro pressiona o lado ambiental e social do contrato.",
"custo": 2,
"nivel": 2,
"baralho": 2,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
11
],
[
3,
1
],
[
4,
6
],
[
5,
-4
],
[
7,
-3
],
[
8,
1
]
],
"img": "ParceriaPublicoPrivadaDeInfraestrutura",
"resumo": "Na PPP, uma empresa privada constrói e opera uma obra pública por décadas e é paga pelo governo, pelos usuários ou pelos dois.",
"real": "A Linha 4 Amarela do Metrô de São Paulo foi a primeira PPP do país, contratada com base na Lei 11.079 de 2004.",
"pros": "Contratos longos e complexos podem favorecer a empresa, e o governo continua responsável se o serviço falhar.",
"fontes": [
[
"Linha 4 do Metrô de São Paulo (Wikipédia)",
"https://pt.wikipedia.org/wiki/Linha_4_do_Metr%C3%B4_de_S%C3%A3o_Paulo"
],
[
"Lei 11.079/2004 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11079.htm"
]
]
},
{
"id": "CardParqueAlagavel",
"nome": "Parque Alagável",
"desc": "Um parque que enche nas chuvas e protege os bairros vizinhos.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
1
],
[
5,
6
],
[
7,
2
]
],
"img": null,
"resumo": "Um parque projetado para encher nas chuvas fortes guarda a água que alagaria os bairros vizinhos e, no resto do ano, é área verde e de lazer.",
"real": "O Parque Barigui, em Curitiba, foi criado em 1972 em volta de um lago formado pelo represamento do rio, para conter cheias. Nas chuvas fortes, o lago sobe e protege as casas em volta.",
"pros": "O parque ocupa muita área perto do rio, e o lago precisa ser desassoreado de tempos em tempos, porque a terra trazida pela chuva reduz o espaço para a água.",
"fontes": [
[
"Parque Barigui (Wikipédia)",
"https://pt.wikipedia.org/wiki/Parque_Barigui"
],
[
"Prefeitura de Curitiba, desassoreamento dos lagos",
"https://www.curitiba.pr.gov.br/noticias/servico-continuo-de-desassoreamento-dos-lagos-dos-parques-garante-a-contencao-das-chuvas-em-curitiba/71273"
]
]
},
{
"id": "CardParqueEolico",
"nome": "Parque Eólico",
"desc": "Energia limpa fora do perímetro urbano.",
"custo": 3,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
7
],
[
4,
8
],
[
5,
5
]
],
"img": "ParqueEolico",
"resumo": "Turbinas eólicas geram eletricidade com o vento, sem queimar combustível.",
"real": "A energia eólica cresceu rápido no Brasil, com a maior parte dos parques no Nordeste, onde os ventos são fortes e constantes.",
"pros": "O vento varia, então é preciso outra fonte de reserva; parques mal planejados afetam comunidades vizinhas e aves.",
"fontes": [
[
"Energia eólica no Brasil (Wikipédia)",
"https://pt.wikipedia.org/wiki/Energia_e%C3%B3lica_no_Brasil"
]
]
},
{
"id": "CardParqueTecnologicoDeExportacao",
"nome": "Parque Tecnológico de Exportação",
"desc": "Parque tecnológico com incentivo fiscal atrai empresas de exportação de tecnologia. Modelo real: o Porto Digital de Recife, referência brasileira de polo de inovação, gera renda e pesquisa, mas o entorno valoriza rápido e pressiona quem já morava ali.",
"custo": 3,
"nivel": 2,
"baralho": 2,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
8
],
[
1,
-1
],
[
3,
-2
],
[
4,
16
],
[
5,
-2
],
[
7,
-1
]
],
"img": "ParqueTecnologicoDeExportacao",
"resumo": "Parques tecnológicos concentram empresas de software e serviços, com incentivos e universidades por perto.",
"real": "O Porto Digital foi fundado em 2000 no bairro do Recife Antigo para reter profissionais qualificados e revitalizar o centro histórico.",
"pros": "Incentivos fiscais têm custo, e a valorização do entorno pode expulsar moradores antigos.",
"fontes": [
[
"Porto Digital (Wikipédia)",
"https://pt.wikipedia.org/wiki/Porto_Digital"
],
[
"Porto Digital",
"https://www.portodigital.org/"
]
]
},
{
"id": "CardParqueUrbano",
"nome": "Parque Urbano",
"desc": "Área verde para lazer e respiro da cidade.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
1
],
[
3,
1
],
[
5,
4
],
[
7,
2
]
],
"img": "ParqueUrbano",
"resumo": "Parques dão lazer, sombra e contato com a natureza, e muitos também guardam a água da chuva e evitam enchentes.",
"real": "O Parque Barigui, em Curitiba, criado em 1972, tem um lago que ajuda a controlar as cheias do rio Barigui.",
"pros": "Parques custam manutenção e segurança, e podem valorizar tanto o entorno que expulsam moradores antigos.",
"fontes": [
[
"Parque Barigui (Wikipédia)",
"https://pt.wikipedia.org/wiki/Parque_Barigui"
],
[
"OMS, Urban green spaces and health (2016)",
"https://www.who.int/europe/publications/i/item/WHO-EURO-2016-3352-43111-60341"
]
]
},
{
"id": "CardPlanejamentoUrbano",
"nome": "Planejamento Urbano",
"desc": "Ação livre: escolha uma carta já liberada do baralho e coloque na mão. Não gasta a jogada do turno.",
"custo": 5,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 1,
"copias": 1,
"extra": 0,
"efeitos": [],
"img": "PlanejamentoUrbano",
"resumo": "Planejar a cidade é decidir com antecedência onde morar, trabalhar, circular e preservar, em vez de correr atrás dos problemas.",
"real": "No Brasil, a Constituição e o Estatuto da Cidade tornam o plano diretor obrigatório para cidades com mais de 20 mil habitantes, com revisão a cada dez anos.",
"pros": "Planos que ficam no papel ou que são capturados por interesses privados não mudam a cidade.",
"fontes": [
[
"Plano diretor (Wikipédia)",
"https://pt.wikipedia.org/wiki/Plano_diretor"
],
[
"Estatuto da Cidade, Lei 10.257/2001 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10257.htm"
]
]
},
{
"id": "CardPoloLogistico",
"nome": "Polo Logístico",
"desc": "Centro de distribuição perto das rodovias movimenta carga pra cidade inteira. Peça padrão de qualquer polo industrial moderno, mas o trânsito de caminhões cobra seu preço ambiental e na mobilidade local.",
"custo": 0,
"nivel": 1,
"baralho": 2,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
8
],
[
1,
-2
],
[
3,
1
],
[
4,
11
],
[
5,
-3
],
[
8,
-2
]
],
"img": "PoloLogistico",
"resumo": "Galpões de distribuição perto das rodovias atraem empresas e empregos e encurtam o caminho das mercadorias.",
"real": "Cajamar, na Grande São Paulo, virou um dos maiores polos logísticos do país, com centros de distribuição de grandes varejistas à beira das rodovias.",
"pros": "O tráfego de caminhões desgasta as vias, polui e congestiona, e muitos dos empregos pagam pouco.",
"fontes": [
[
"Cajamar (Wikipédia)",
"https://pt.wikipedia.org/wiki/Cajamar"
]
]
},
{
"id": "CardPostoDeSaude",
"nome": "Posto de Saúde",
"desc": "Atenção básica perto de casa.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
-1
],
[
3,
1
],
[
7,
7
]
],
"img": "PostoDeSaude",
"resumo": "A atenção básica resolve a maior parte dos problemas de saúde perto de casa e evita que eles cheguem ao hospital.",
"real": "A Estratégia Saúde da Família, iniciada em 1994, leva equipes com médico, enfermagem e agentes comunitários às Unidades Básicas de Saúde de todo o país.",
"pros": "Falta de médicos em regiões afastadas e o custo de manter as equipes são os maiores desafios.",
"fontes": [
[
"Estratégia Saúde da Família (Wikipédia)",
"https://pt.wikipedia.org/wiki/Estrat%C3%A9gia_Sa%C3%BAde_da_Fam%C3%ADlia"
]
]
},
{
"id": "CardPostoPolicial",
"nome": "Posto Policial",
"desc": "Presença policial no bairro reduz a criminalidade.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
-1
],
[
2,
7
]
],
"img": "PostoPolicial",
"resumo": "Policiamento fixo num bairro aproxima a polícia dos moradores e responde mais rápido às ocorrências.",
"real": "As Unidades de Polícia Pacificadora, instaladas no Rio de Janeiro a partir de 2008, reduziram a violência em várias comunidades nos primeiros anos, mas perderam força depois.",
"pros": "Sem serviços sociais junto, o efeito some; denúncias de abuso policial minam a confiança da comunidade.",
"fontes": [
[
"Unidade de Polícia Pacificadora (Wikipédia)",
"https://pt.wikipedia.org/wiki/Unidade_de_Pol%C3%ADcia_Pacificadora"
]
]
},
{
"id": "CardPracasDeBolso",
"nome": "Praças de Bolso",
"desc": "Pequenos espaços públicos bem desenhados viram ponto de encontro do bairro, como mostrou William Whyte observando praças de Nova York.",
"custo": 0,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-1
],
[
2,
1
],
[
5,
2
],
[
7,
1
]
],
"img": "PracasDeBolso",
"resumo": "Pequenos espaços públicos bem desenhados, com bancos, sombra e algo para ver, atraem gente e convivência muito além do seu tamanho, como mostrou William Whyte.",
"real": "O Paley Park, em Nova York, aberto em 1967 num terreno do tamanho de um lote, com uma cascata ao fundo, é o exemplo clássico de praça de bolso.",
"pros": "Sem cuidado e uso constante, o espaço se degrada; a escolha do lugar decide se ele vai ser usado.",
"fontes": [
[
"Paley Park (Wikipedia)",
"https://en.wikipedia.org/wiki/Paley_Park"
]
]
},
{
"id": "CardRedeDeFibraOptica",
"nome": "Rede de Fibra Óptica",
"desc": "Cidade conectada: serviços digitais e teletrabalho.",
"custo": 4,
"nivel": 1,
"baralho": 3,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
3
],
[
1,
-1
],
[
2,
1
],
[
3,
1
],
[
4,
6
],
[
8,
1
]
],
"img": "RedeDeFibraOptica",
"resumo": "Internet rápida e estável é a base de serviços digitais, trabalho remoto e sensores na cidade.",
"real": "A companhia de energia municipal de Chattanooga, nos Estados Unidos, montou uma rede de fibra própria e passou a oferecer internet de 1 gigabit em 2010.",
"pros": "Instalar fibra custa caro, e bairros pobres costumam ser os últimos a receber.",
"fontes": [
[
"EPB (Wikipedia)",
"https://en.wikipedia.org/wiki/EPB"
]
]
},
{
"id": "CardRedeDeTransicao",
"nome": "Rede de Transição",
"desc": "Moradores se organizam para depender menos de petróleo.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-1
],
[
2,
3
],
[
5,
3
],
[
7,
2
]
],
"img": null,
"resumo": "Grupos de moradores se organizam para a cidade depender menos de petróleo e de cadeias longas de abastecimento, produzindo comida e energia por perto.",
"real": "O movimento das cidades em transição nasceu de um projeto de estudantes na Irlanda, em 2004, e ganhou forma em Totnes, na Inglaterra, em 2006, com comida local, energia e até moeda própria.",
"pros": "Cada grupo depende do ânimo dos voluntários, e parte das iniciativas não durou: a libra de Totnes, moeda local da cidade, acabou em 2019.",
"fontes": [
[
"Transition town (Wikipedia)",
"https://en.wikipedia.org/wiki/Transition_town"
]
]
},
{
"id": "CardRedeSolarDistribuida",
"nome": "Rede Solar Distribuída",
"desc": "Telhados solares em prédios públicos e residenciais.",
"custo": 3,
"nivel": 2,
"baralho": 1,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-4
],
[
1,
8
],
[
4,
6
],
[
5,
6
]
],
"img": "RedeSolarDistribuida",
"resumo": "Painéis solares em telhados de casas, escolas e prédios públicos geram energia perto de onde ela é usada.",
"real": "No Brasil, a geração distribuída cresceu rápido e ganhou um marco legal com a Lei 14.300, de 2022, que define como a energia excedente é compensada na conta.",
"pros": "Quem não tem telhado ou dinheiro para instalar fica de fora, e muita geração ao meio-dia sobrecarrega a rede.",
"fontes": [
[
"Lei 14.300/2022 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm"
]
]
},
{
"id": "CardRequalificacaoUrbana",
"nome": "Requalificação Urbana",
"desc": "Reforma de área degradada do centro.",
"custo": 2,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-4
],
[
2,
2
],
[
3,
3
],
[
4,
2
],
[
5,
2
],
[
7,
1
],
[
8,
3
]
],
"img": "RequalificacaoUrbana",
"resumo": "Requalificar é recuperar áreas degradadas, como antigos portos, viadutos e fábricas, e devolvê-las ao uso das pessoas.",
"real": "Seul demoliu um viaduto e reabriu o córrego Cheonggyecheon em 2005, criando um parque linear no centro e reduzindo a temperatura do entorno.",
"pros": "As obras são caras, e a valorização pode expulsar os moradores e comerciantes que estavam lá antes.",
"fontes": [
[
"Cheonggyecheon (Wikipedia)",
"https://en.wikipedia.org/wiki/Cheonggyecheon"
]
]
},
{
"id": "CardReusoDeAguaPotavel",
"nome": "Reúso de Água Potável",
"desc": "Água de esgoto tratada até o padrão potável é devolvida à rede. Tecnologia real: o programa NEWater de Singapura, uma das referências mundiais em reúso potável de água.",
"custo": 1,
"nivel": 2,
"baralho": 1,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-4
],
[
1,
-3
],
[
3,
1
],
[
4,
6
],
[
5,
8
],
[
7,
4
]
],
"img": "ReusoDeAguaPotavel",
"resumo": "Esgoto tratado com filtros de membrana e luz ultravioleta pode voltar a ser água de alta qualidade.",
"real": "Singapura produz desde 2003 a NEWater, água de reúso que abastece principalmente a indústria e reforça os reservatórios.",
"pros": "O tratamento gasta bastante energia, e a população precisa confiar que a água é segura.",
"fontes": [
[
"NEWater (Wikipedia)",
"https://en.wikipedia.org/wiki/NEWater"
],
[
"PUB Singapura, NEWater",
"https://www.pub.gov.sg/Public/WaterLoop/OurWaterStory/NEWater"
]
]
},
{
"id": "CardRoboticaNaColetaDeResiduos",
"nome": "Robótica na Coleta de Resíduos",
"desc": "Robôs que separam material reciclável automaticamente, mais rápido e com menos erro que a triagem manual. Tecnologia real (ex. AMP Robotics), mas reduz postos de trabalho na coleta, o dilema clássico da automação.",
"custo": 0,
"nivel": 1,
"baralho": 3,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
-1
],
[
2,
-1
],
[
3,
-1
],
[
4,
7
],
[
5,
5
],
[
8,
1
]
],
"img": "RoboticaNaColetaDeResiduos",
"resumo": "Robôs com visão computacional separam recicláveis nas esteiras de triagem mais rápido e com menos erros.",
"real": "Usinas de triagem na Europa e nos Estados Unidos já usam robôs com inteligência artificial para separar plástico, papel e metal.",
"pros": "A automação reduz postos de trabalho de triagem, e no Brasil boa parte da reciclagem depende de catadores.",
"fontes": [
[
"Wilts et al. (2021), Resources",
"https://doi.org/10.3390/resources10040028"
]
]
},
{
"id": "CardRuasCompletas",
"nome": "Ruas Completas",
"desc": "Ruas redesenhadas para pedestre, ciclista e ônibus, não só carro, reduzem acidentes e destravam o deslocamento de todo mundo.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
2,
1
],
[
5,
2
],
[
7,
1
],
[
8,
4
]
],
"img": "RuasCompletas",
"resumo": "Ruas completas são desenhadas para todos: calçadas largas, travessias seguras, ciclovias e faixas de ônibus, não só para carros.",
"real": "A política de Complete Streets foi adotada por centenas de cidades nos Estados Unidos; no Brasil, o WRI Brasil apoia projetos de ruas completas em várias capitais.",
"pros": "Tirar faixas ou vagas de carro gera resistência de motoristas e comerciantes, e a obra atrapalha a rua por meses.",
"fontes": [
[
"Complete streets (Wikipedia)",
"https://en.wikipedia.org/wiki/Complete_streets"
],
[
"WRI Brasil, Ruas Completas",
"https://www.wribrasil.org.br/ruas-completas"
]
]
},
{
"id": "CardSaneamentoIntegrado",
"nome": "Saneamento Integrado",
"desc": "Água e esgoto tratados em toda a cidade.",
"custo": 3,
"nivel": 2,
"baralho": 1,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-6
],
[
1,
-1
],
[
3,
2
],
[
4,
6
],
[
5,
6
],
[
7,
8
]
],
"img": "SaneamentoIntegrado",
"resumo": "Água tratada, esgoto coletado e drenagem juntos evitam doenças e poluição dos rios.",
"real": "O Marco Legal do Saneamento, de 2020, fixou a meta de levar água a 99% e coleta de esgoto a 90% da população até 2033.",
"pros": "Obras de esgoto são caras e invisíveis, e a forma de financiá-las, por tarifas ou privatização, é debatida.",
"fontes": [
[
"Lei 14.026/2020 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14026.htm"
]
]
},
{
"id": "CardSeloCittaslow",
"nome": "Selo Cittaslow",
"desc": "A cidade adota o ritmo lento: comércio local e centro a pé.",
"custo": 1,
"nivel": 0,
"baralho": 4,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
1
],
[
2,
1
],
[
3,
-1
],
[
5,
3
],
[
8,
2
]
],
"img": null,
"resumo": "A cidade adota o ritmo lento: valoriza o comércio e a comida da região, cuida da paisagem e da tradição e deixa o centro mais calmo para quem anda a pé.",
"real": "A rede Cittaslow foi fundada na Itália em 1999, a partir de Greve in Chianti. Só cidades com menos de 50 mil habitantes são membros plenos; no Brasil, Socorro (SP) faz parte.",
"pros": "O selo combina com cidade pequena e turismo, mas não serve de modelo para metrópoles, e frear o crescimento pode afastar quem chega procurando emprego.",
"fontes": [
[
"Cittaslow (Wikipedia)",
"https://en.wikipedia.org/wiki/Cittaslow"
]
]
},
{
"id": "CardSemaforosAdaptativos",
"nome": "Semáforos Adaptativos",
"desc": "Sinalização que se ajusta ao fluxo de trânsito em tempo real, sem tempo fixo de espera. Tecnologia real de controle de tráfego adaptativo (sistemas como SCOOT/SCATS), em uso em centenas de cidades.",
"custo": 2,
"nivel": 1,
"baralho": 3,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
2,
-1
],
[
4,
3
],
[
5,
1
],
[
8,
6
]
],
"img": "SemaforosAdaptativos",
"resumo": "Semáforos adaptativos mudam o tempo de verde conforme o fluxo medido por sensores, em vez de seguir um ciclo fixo.",
"real": "O sistema SCATS, criado na Austrália nos anos 1970, controla hoje semáforos em mais de 200 cidades pelo mundo.",
"pros": "Os sensores precisam de manutenção constante, e um trânsito mais fluido pode atrair mais carros.",
"fontes": [
[
"SCATS (Wikipedia)",
"https://en.wikipedia.org/wiki/Sydney_Coordinated_Adaptive_Traffic_System"
]
]
},
{
"id": "CardSimbioseIndustrial(EconomiaCircular)",
"nome": "Simbiose Industrial (Economia Circular)",
"desc": "Resíduo de uma indústria vira insumo da indústria vizinha, num ciclo fechado. Modelo real: o distrito industrial de Kalundborg, na Dinamarca, a simbiose industrial mais estudada do mundo, décadas rodando sem perder resíduo.",
"custo": 3,
"nivel": 3,
"baralho": 1,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
3
],
[
4,
8
],
[
5,
9
],
[
7,
1
]
],
"img": "SimbioseIndustrial(EconomiaCircular)",
"resumo": "Na simbiose industrial, o resíduo ou o calor que sobra de uma fábrica vira insumo da vizinha.",
"real": "Em Kalundborg, na Dinamarca, empresas trocam vapor, água, gesso e outros resíduos entre si desde os anos 1970.",
"pros": "As empresas ficam dependentes umas das outras, e a troca exige proximidade e confiança.",
"fontes": [
[
"Kalundborg Eco-industrial Park (Wikipedia)",
"https://en.wikipedia.org/wiki/Kalundborg_Eco-industrial_Park"
],
[
"Economia circular (Wikipédia)",
"https://pt.wikipedia.org/wiki/Economia_circular"
]
]
},
{
"id": "CardSmartGrid",
"nome": "Smart Grid",
"desc": "Rede elétrica inteligente que se auto-regula.",
"custo": 7,
"nivel": 3,
"baralho": 3,
"pesquisa": 45,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
3
],
[
1,
7
],
[
2,
1
],
[
4,
6
],
[
5,
5
],
[
8,
1
]
],
"img": "SmartGrid",
"resumo": "Uma rede elétrica inteligente usa medidores e sensores para equilibrar geração e consumo em tempo real e isolar falhas rapidamente.",
"real": "Redes inteligentes estão sendo implantadas em vários países para integrar energia solar e eólica, que variam ao longo do dia.",
"pros": "A troca de medidores custa caro, os dados de consumo revelam hábitos das casas, e a rede fica exposta a ataques digitais.",
"fontes": [
[
"Smart grid (Wikipedia)",
"https://en.wikipedia.org/wiki/Smart_grid"
],
[
"Awad e Bayoumi (2026), Smart Cities",
"https://doi.org/10.3390/smartcities9060096"
]
]
},
{
"id": "CardTelemedicina",
"nome": "Telemedicina",
"desc": "Consulta remota reduz fila e deslocamento.",
"custo": 3,
"nivel": 2,
"baralho": 3,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-2
],
[
1,
-1
],
[
4,
5
],
[
5,
1
],
[
7,
6
],
[
8,
2
]
],
"img": "Telemedicina",
"resumo": "Consultas por vídeo e laudos a distância levam especialistas a lugares onde eles não existem.",
"real": "A Lei 14.510, de 2022, regulamentou a telessaúde em todo o Brasil depois da expansão durante a pandemia.",
"pros": "Exige internet e familiaridade com a tecnologia, não substitui o exame físico e precisa proteger dados sensíveis.",
"fontes": [
[
"Lei 14.510/2022 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14510.htm"
]
]
},
{
"id": "CardTelhadosVerdes",
"nome": "Telhados Verdes",
"desc": "Telhados cobertos de vegetação reduzem o calor, absorvem chuva e isolam melhor os prédios. Política real adotada por cidades como Toronto (Green Roof Bylaw) e boa parte da União Europeia.",
"custo": 1,
"nivel": 1,
"baralho": 1,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-3
],
[
1,
1
],
[
4,
5
],
[
5,
6
],
[
7,
1
]
],
"img": "TelhadosVerdes",
"resumo": "Telhados com vegetação isolam o calor, reduzem o gasto com ar-condicionado e seguram parte da água da chuva.",
"real": "Nova York dá desconto no imposto predial desde 2009 a quem cobre ao menos metade do telhado com vegetação.",
"pros": "O telhado precisa aguentar o peso extra, e a instalação e a manutenção custam mais que um telhado comum.",
"fontes": [
[
"Green roof (Wikipedia)",
"https://en.wikipedia.org/wiki/Green_roof"
]
]
},
{
"id": "CardTermosDeUso",
"nome": "Termos de Uso",
"desc": "Cláusulas do contrato de dados com a big tech. Ocupam lugar na mão e não mudam nada na cidade.",
"custo": 0,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 1,
"efeitos": [],
"img": null,
"resumo": "As cláusulas do contrato de dados com a big tech chegam à mesa da prefeitura a cada turno. Ocupam tempo da gestão e não melhoram nada na cidade.",
"real": "No projeto de Toronto, a proposta de um fundo independente para guardar os dados urbanos foi criticada por especialistas, e a ex-comissária de privacidade de Ontário, Ann Cavoukian, deixou o cargo de consultora do projeto.",
"pros": "Ler e negociar termos custa caro; aceitar sem ler custa mais tarde.",
"fontes": [
[
"Sidewalk Toronto (Wikipedia)",
"https://en.wikipedia.org/wiki/Sidewalk_Toronto"
]
]
},
{
"id": "CardUniversidadePublica",
"nome": "Universidade Pública",
"desc": "Motor de pesquisa de longo prazo.",
"custo": 2,
"nivel": 2,
"baralho": 3,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-6
],
[
1,
-2
],
[
2,
1
],
[
3,
3
],
[
4,
12
],
[
5,
1
],
[
7,
2
]
],
"img": "UniversidadePublica",
"resumo": "Universidades formam pesquisadores, produzem ciência e dão origem a empresas de tecnologia ao redor.",
"real": "A Unicamp, em Campinas, está entre as instituições que mais depositam patentes no Brasil e ajudou a formar um polo de tecnologia na região.",
"pros": "O retorno é lento e difícil de medir, e sem empregos locais os formados vão embora.",
"fontes": [
[
"Universidade Estadual de Campinas (Wikipédia)",
"https://pt.wikipedia.org/wiki/Universidade_Estadual_de_Campinas"
]
]
},
{
"id": "CardUsinaTermica",
"nome": "Usina Térmica",
"desc": "Energia barata e rápida ao custo do ar da cidade.",
"custo": 2,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
2
],
[
1,
8
],
[
5,
-6
],
[
7,
-3
]
],
"img": "UsinaTermica",
"resumo": "Usinas termelétricas queimam gás, carvão ou óleo e podem ser ligadas a qualquer hora, o que garante energia quando outras fontes falham.",
"real": "Na crise hídrica de 2020 e 2021, com os reservatórios das hidrelétricas baixos, o Brasil acionou as termelétricas e criou uma bandeira tarifária de escassez hídrica na conta de luz.",
"pros": "Térmicas emitem gases de efeito estufa e poluem o ar local, e a energia delas é cara.",
"fontes": [
[
"Crise hídrica no Brasil em 2020 a 2021 (Wikipédia)",
"https://pt.wikipedia.org/wiki/Crise_h%C3%ADdrica_no_Brasil_em_2020%E2%80%932021"
]
]
},
{
"id": "CardVLTMetroLeve",
"nome": "VLT / Metrô Leve",
"desc": "Obra cara que redesenha a cidade.",
"custo": 5,
"nivel": 2,
"baralho": 3,
"pesquisa": 30,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
-8
],
[
1,
-3
],
[
2,
1
],
[
3,
4
],
[
4,
3
],
[
5,
3
],
[
7,
1
],
[
8,
10
]
],
"img": "VLTMetroLeve",
"resumo": "O veículo leve sobre trilhos leva muita gente com conforto, sem emitir poluição na rua, e ajuda a requalificar o centro por onde passa.",
"real": "O VLT Carioca começou a operar em 2016 no centro do Rio de Janeiro, ligando a rodoviária, o aeroporto Santos Dumont e a zona portuária.",
"pros": "A obra é cara e longa, e a operação depende de subsídio e de integração com ônibus.",
"fontes": [
[
"VLT Carioca (Wikipédia)",
"https://pt.wikipedia.org/wiki/VLT_Carioca"
]
]
},
{
"id": "CardZonaComercial",
"nome": "Zona Comercial",
"desc": "Novos comércios geram renda, mas trazem trânsito e poluição.",
"custo": 1,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
6
],
[
1,
-2
],
[
3,
2
],
[
5,
-2
],
[
8,
-1
]
],
"img": "ZonaComercial",
"resumo": "Reservar áreas para comércio concentra lojas e serviços, gera empregos e arrecadação.",
"real": "O zoneamento por uso começou em Nova York em 1916 e se espalhou pelo mundo; as cidades brasileiras definem as zonas na lei de uso e ocupação do solo.",
"pros": "Separar demais os usos esvazia o bairro à noite e obriga as pessoas a se deslocar de carro para tudo.",
"fontes": [
[
"Zoneamento (Wikipédia)",
"https://pt.wikipedia.org/wiki/Zoneamento"
],
[
"Euclidean zoning (Wikipedia)",
"https://en.wikipedia.org/wiki/Euclidean_zoning"
]
]
},
{
"id": "CardZonaDeProcessamentoDeExportacao",
"nome": "Zona de Processamento de Exportação",
"desc": "Área com regras fiscais especiais atrai indústria e exportação. Modelo real de zona de livre comércio, como a Zona Franca de Manaus, a renda sobe, mas a pressão ambiental e sobre a saúde sobe junto.",
"custo": 3,
"nivel": 1,
"baralho": 2,
"pesquisa": 15,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
9
],
[
1,
-2
],
[
3,
1
],
[
4,
15
],
[
5,
-4
],
[
7,
-2
]
],
"img": "ZonaDeProcessamentoDeExportacao",
"resumo": "Zonas com impostos reduzidos atraem fábricas que produzem para exportar ou para o mercado nacional.",
"real": "A Zona Franca de Manaus, criada pelo Decreto-Lei 288 de 1967, formou o Polo Industrial de Manaus, com fábricas de eletrônicos e motocicletas.",
"pros": "A renúncia de impostos tem custo para todo o país, e as empresas podem ir embora quando o incentivo acaba.",
"fontes": [
[
"Zona Franca de Manaus (Wikipédia)",
"https://pt.wikipedia.org/wiki/Zona_Franca_de_Manaus"
],
[
"Decreto-Lei 288/1967 (Planalto)",
"https://www.planalto.gov.br/ccivil_03/decreto-lei/del0288.htm"
]
]
},
{
"id": "CardZoneamentoDeUsoMisto",
"nome": "Zoneamento de Uso Misto",
"desc": "Comércio, moradia e serviço no mesmo quarteirão: mais gente na rua olhando pra rua reduz o crime, a ideia de Jane Jacobs sobre a vida urbana.",
"custo": 2,
"nivel": 0,
"baralho": 0,
"pesquisa": 0,
"habilidade": 0,
"copias": 1,
"extra": 0,
"efeitos": [
[
0,
2
],
[
1,
1
],
[
2,
2
],
[
3,
1
],
[
5,
1
],
[
8,
1
]
],
"img": "ZoneamentoDeUsoMisto",
"resumo": "Misturar moradia, comércio e serviços no mesmo bairro deixa as ruas movimentadas o dia todo. Jane Jacobs chamou isso de olhos na rua, em 1961: gente circulando inibe o crime.",
"real": "A cidade de 15 minutos, adotada por Paris desde 2020, propõe que moradia, trabalho, escola e lazer fiquem a 15 minutos a pé ou de bicicleta.",
"pros": "Misturar usos gera conflitos de vizinhança, como barulho, e pode valorizar o bairro a ponto de expulsar moradores.",
"fontes": [
[
"Jane Jacobs (Wikipédia)",
"https://pt.wikipedia.org/wiki/Jane_Jacobs"
],
[
"15-minute city (Wikipedia)",
"https://en.wikipedia.org/wiki/15-minute_city"
],
[
"Moreno et al. (2021), Smart Cities",
"https://doi.org/10.3390/smartcities4010006"
]
]
}
];

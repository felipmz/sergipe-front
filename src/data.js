// As técnicas usam informações das fontes listadas em `fontes`.

// Preencha os campos quando a equipe confirmar os dados.
const emailDoProjeto = import.meta.env.VITE_CONTATO_EMAIL?.trim() || 'depontoempontosaberetexteis@gmail.com';
const cedidasPorRosana = 'Rosana Rocha Siqueira';
const creditosDaEntrevista = 'Maria Isabella Ribeiro Chaves';

export const projeto = {
  nome: 'De ponto em ponto',
  slogan: 'Faça parte da nossa história',
  disciplina: 'Gerência de Projetos',
  curso: 'Bacharelado em Sistemas de Informação',
  professora: 'Rosana Rocha Siqueira',
  instituicao: 'Instituto Federal de Sergipe (IFS)',
  campus: 'Lagarto',
  periodo: '',
  email: emailDoProjeto,
  gmailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(emailDoProjeto),
};

export const equipe = [
  {
    nome: 'Adrielly Santos Maranduba',
    papel: 'Pesquisa e Conteúdo Cultural',
    foto: '/fotos/equipe/adrielly.jpg',
    enquadramento: '50% 48%',
  },
  {
    nome: 'Felipe Barbosa Brito',
    papel: 'Gerência de Projeto',
    foto: '/fotos/equipe/felipe-barbosa.jpg',
  },
  {
    nome: 'Felipe Menezes da Silva',
    papel: 'UX/UI Design e Identidade Visual',
    foto: '/fotos/equipe/felipe-menezes.jpg',
    enquadramento: '50% 15%',
  },
  {
    nome: 'José Herbert Andrade Silva',
    papel: 'Desenvolvimento Web',
    foto: '/fotos/equipe/herbert.jpg',
  },
  {
    nome: 'Maria Isabella Ribeiro Chaves',
    papel: 'Documentação e Produção Audiovisual',
    foto: '/fotos/equipe/isabella.jpg',
    enquadramento: '50% 25%',
  },
];

// Fotografias do acervo com créditos e licenças quando aplicáveis.
export const fotos = {
  rendaIrlandesa: null,
  redende: null,
  feiraLagartoBanca: {
    src: '/fotos/feira-lagarto/banca-de-artesanato.webp',
    alt: 'Peças em crochê vermelho, rosa, azul e branco expostas na feira',
    legenda: 'Peças expostas na feira de artesanato em Lagarto',
    cedidaPor: creditosDaEntrevista,
  },
  feiraLagartoSantas: {
    src: '/fotos/feira-lagarto/figuras-artesanais.webp',
    alt: 'Três figuras de santas feitas à mão com flores e detalhes nas vestes',
    legenda: 'Santas artesanais de Jane',
    cedidaPor: creditosDaEntrevista,
  },
  feiraLagartoPecaOval: {
    src: '/fotos/feira-lagarto/peca-oval.webp',
    alt: 'Peça oval de crochê marrom com pontos vazados e uma faixa rosa na borda',
    legenda: 'Peça em crochê com pontos vazados',
    cedidaPor: creditosDaEntrevista,
  },
  feiraLagartoChapeu: {
    src: '/fotos/feira-lagarto/chapeu-com-flores.webp',
    alt: 'Chapéu cinza de crochê enfeitado com duas flores amarelas',
    legenda: 'Chapéu de crochê com flores',
    cedidaPor: creditosDaEntrevista,
  },
  feiraLagartoRoupas: {
    src: '/fotos/feira-lagarto/roupas-em-manequins.webp',
    alt: 'Dois manequins com uma peça verde e um casaco claro de crochê',
    legenda: 'Vestuário em crochê exposto na feira',
    cedidaPor: creditosDaEntrevista,
  },
  otaviaRetalhosColoridos: {
    src: '/fotos/acervo-otavia/retalhos-coloridos.jpg',
    alt: 'Seis retalhos claros com flores, desenhos e faixas de pontos vazados',
    legenda: 'Amostras de bordado de Otávia, com motivos coloridos e pontos vazados',
    cedidaPor: cedidasPorRosana,
  },
  otaviaAmostrasVazadas: {
    src: '/fotos/acervo-otavia/amostras-vazadas.jpg',
    alt: 'Retalhos brancos com desenhos vazados em círculos e quadrados',
    legenda: 'Testes de pontos vazados em retalhos',
    cedidaPor: cedidasPorRosana,
  },
  otaviaAmostrasComBordas: {
    src: '/fotos/acervo-otavia/amostras-com-bordas.jpg',
    alt: 'Três retalhos claros com contornos bordados e pequenos motivos coloridos',
    legenda: 'Amostras com bordas e pequenos desenhos bordados',
    cedidaPor: cedidasPorRosana,
  },
  otaviaBastidores: {
    src: '/fotos/acervo-otavia/bastidores-e-utensilios.jpg',
    alt: 'Aros de bastidores, agulhas e fita métrica sobre tecido vermelho',
    legenda: 'Bastidores e utensílios guardados no acervo de Otávia',
    cedidaPor: cedidasPorRosana,
  },
  otaviaCrocheComAgulhas: {
    src: '/fotos/acervo-otavia/croche-com-agulhas.jpg',
    alt: 'Peças claras de crochê com duas agulhas apoiadas sobre os pontos',
    legenda: 'Crochê e agulhas do acervo familiar',
    cedidaPor: cedidasPorRosana,
  },
  otaviaPecasECaderno: {
    src: '/fotos/acervo-otavia/pecas-e-caderno.jpg',
    alt: 'Peças em tons de azul e creme ao lado de um pequeno caderno estampado',
    legenda: 'Peças e materiais guardados no acervo familiar',
    cedidaPor: cedidasPorRosana,
  },
  acervoBordadoFundoPreto: {
    src: '/fotos/acervo-otavia/bordado-fundo-preto.jpg',
    alt: 'Bordado sobre tecido preto com uma palmeira, flores e um sol amarelo',
    legenda: 'Bordado sobre fundo preto, de autoria desconhecida',
    cedidaPor: cedidasPorRosana,
  },
  acervoAvessoFloral: {
    src: '/fotos/acervo-otavia/avesso-bordado-floral.jpg',
    alt: 'Tecido dobrado mostrando os fios rosas e verdes no avesso de um bordado floral',
    legenda: 'O avesso mostra o percurso dos fios no bordado floral',
    cedidaPor: cedidasPorRosana,
  },
  acervoFaixasBordadas: {
    src: '/fotos/acervo-otavia/faixas-bordadas.jpg',
    alt: 'Faixas de tecido branco com motivos vermelhos repetidos e acabamento rendado',
    legenda: 'Detalhe das faixas bordadas e de seu acabamento',
    cedidaPor: cedidasPorRosana,
  },
  ifs: {
    src: '/fotos/ifs-campus-lagarto.webp',
    alt: 'Fachada do IFS Campus Lagarto, com arcos, cobogós e palmeiras à frente',
    legenda: 'Fachada do Instituto Federal de Sergipe, Campus Lagarto',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  maosCroche: {
    src: '/fotos/maos-croche.jpg',
    alt: 'Mãos de uma senhora fazendo crochê com linha branca',
    legenda: 'Mãos que fazem crochê, imagem ilustrativa',
    credito: 'Miluša Snidová',
    licenca: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Details_of_the_hands_of_an_elderly_woman_crocheting_a_curtain_01.jpg',
  },
  rendeira: {
    src: '/fotos/renda-bilro-rendeira.jpg',
    alt: 'Rendeira sentada trabalhando com bilros sobre uma almofada estampada',
    legenda: 'Renda de bilro em Tibau (RN), imagem ilustrativa',
    credito: 'Luiznazareno',
    licenca: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Mulher_trabalhando_na_produ%C3%A7%C3%A3o_de_renda_de_bilros.JPG',
  },
  bilroAlmofada: {
    src: '/fotos/renda-bilro-almofada.jpg',
    alt: 'Renda branca em formação sobre a almofada, presa por alfinetes, com bilros de madeira',
    legenda: 'Renda de bilro em Ilha Grande (PI), imagem ilustrativa',
    credito: 'Rosilândia Melo',
    licenca: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Renda_de_bilro_da_Ilha_Grande-PI.jpg',
  },
  tobiasBarreto: {
    src: '/fotos/tobias-barreto.jpg',
    alt: 'Vista aérea da cidade de Tobias Barreto, em Sergipe',
    legenda: 'Tobias Barreto (SE), vista aérea',
    credito: 'EduardoGois2023',
    licenca: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Imagem_a%C3%A9rea_tobias_barreto.jpg',
  },
  pontoCruz: {
    src: '/fotos/ponto-cruz.jpg',
    alt: 'Bordado em ponto-cruz em andamento, com agulha e linhas coloridas',
    legenda: 'Ponto-cruz em andamento, imagem ilustrativa',
    credito: 'DomenikaBo',
    licenca: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Cross-stich-in-progress.jpg',
  },
  bordadoTrilho: {
    src: '/fotos/bordado-trilho.jpg',
    alt: 'Bordado em ponto-cruz com figuras coloridas sobre um trilho ondulado, em tecido branco',
    legenda: 'Figuras coloridas bordadas sobre um trilho',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  bordadoCarrossel: {
    src: '/fotos/bordado-carrossel.jpg',
    alt: 'Carrossel de cavalinhos em ponto-cruz, com toldo colorido e bandeira verde',
    legenda: 'Carrossel bordado em ponto-cruz',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  bordadoRodaGigante: {
    src: '/fotos/bordado-roda-gigante.jpg',
    alt: 'Roda-gigante bordada em ponto-cruz, com estrutura laranja e cabines coloridas',
    legenda: 'Roda-gigante bordada em ponto-cruz',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  crochePecaClara: {
    src: '/fotos/croche-peca-clara.jpg',
    alt: 'Peça redonda de crochê claro com pontos vazados, sobre um tecido rosa',
    legenda: 'Pontos vazados em uma peça de crochê da família',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  crocheEmAndamento: {
    src: '/fotos/croche-em-andamento.jpg',
    alt: 'Peça redonda de crochê vermelho e branco, com uma agulha azul e um novelo vermelho ao lado',
    legenda: 'Peça de crochê em andamento',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  casinhasConjunto: {
    src: '/fotos/casinhas-conjunto.jpg',
    alt: 'Conjunto de miniaturas de casas e igrejas com fachadas claras e detalhes azuis',
    legenda: 'Casas e igrejas em miniatura',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  casinhasFachada: {
    src: '/fotos/casinhas-fachada.jpg',
    alt: 'Casinha em miniatura com fachada amarela, faixas verdes e aberturas para porta e janela',
    legenda: 'Porta e janela recortadas na fachada',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  casinhasIgreja: {
    src: '/fotos/casinhas-igreja.jpg',
    alt: 'Miniatura de igreja branca e azul vista de cima, com cruz, altar e piso desenhado',
    legenda: 'Interior de uma igreja em miniatura',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  casinhasTelhado: {
    src: '/fotos/casinhas-telhado.jpg',
    alt: 'Vista frontal de uma miniatura com fachada aberta, colunas azuis e telhado de duas águas',
    legenda: 'Detalhe da estrutura e do telhado',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  pinturaVidroCenaInfantil: {
    src: '/fotos/pintura-vidro-cena-infantil.jpg',
    alt: 'Pintura em vidro de uma menina de chapéu branco em um jardim, ao lado de um gato',
    legenda: 'Cena de infância em meio à natureza',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  pinturaVidroCenaReligiosa: {
    src: '/fotos/pintura-vidro-cena-religiosa.jpg',
    alt: 'Pintura em vidro de Jesus vestindo vermelho, com uma lanterna, diante de uma porta de madeira',
    legenda: 'Jesus diante de uma porta',
    credito: 'Maria Isabella Ribeiro Chaves',
  },
  mercado: {
    src: '/fotos/mercado-thales-ferraz.jpg',
    alt: 'Fachada colorida do Mercado de Artesanato Thales Ferraz, em Aracaju',
    legenda: 'Mercado de Artesanato Thales Ferraz, Aracaju (SE)',
    credito: 'Paul R. Burley',
    licenca: 'CC0',
    url: 'https://commons.wikimedia.org/wiki/File:Mercado_de_Artesanato_Thales_Ferraz_Aracaju_Sergipe_20220411-8834.jpg',
  },
};

export const fontes = {
  baseConceitual: 'MDIC. Base conceitual do artesanato brasileiro. Brasília: Programa do Artesanato Brasileiro, 2012.',
  artesanatoBrasil: 'SEBRAE. Artesanato Brasil. Brasília: Sebrae, 2016.',
  mercadoBordados: 'SEBRAE; ESPM. Estudo de mercado: bordados e rendas para cama, mesa e banho. 2008.',
};

export const referencias = {
  iphan: ['Iphan · Registro do modo de fazer renda irlandesa', 'https://bcr.iphan.gov.br/acoes-de-salvaguarda/registro-do-modo-de-fazer-renda-irlandesa-tendo-como-referencia-o-oficio-em-divina-pastora-se-como-patrimonio-cultural-do-brasil/'],
  rendeiras: ['Rede Artesol · Associação de rendeiras de Divina Pastora', 'https://redeartesol.org.br/rede/asderen/'],
  feira: ['Assembleia Legislativa de Sergipe · Feira da Coruja', 'https://al.se.leg.br/feiras-livres-contribuem-com-a-economia-local-fortalecem-a-cultura-em-sergipe/'],
  poloTextil: ['Governo de Sergipe · Polo têxtil de Tobias Barreto', 'https://sergipe.se.gov.br/vge/noticia/tobias_barreto_fortalece_vocacao_textil_com_industrias_incentivadas_pelo_governo_de_sergipe'],
  croche: ['Governo de Sergipe · Artesanato sergipano na Fenacce', 'https://www.se.gov.br/vge/noticia/sergipe_alcanca_2_posicao_no_ranking_de_vendas_da_6_fenacce'],
};

// `local` vazio para fichas com recorte estadual.
export const tecnicas = [
  {
    id: 'renda-irlandesa',
    nome: 'Renda irlandesa',
    tipo: 'Renda',
    local: 'Divina Pastora',
    resumo: 'Com agulha, linha e lacê, as rendeiras de Divina Pastora mantêm vivo um saber reconhecido como patrimônio cultural do Brasil.',
    texto: 'As rendeiras alinhavam o lacê, um cordão achatado, sobre um desenho em papel. Com agulha e linha, preenchem os espaços entre os contornos e, ao retirar o papel, revelam a trama. Em 28 de janeiro de 2009, o Iphan inscreveu esse modo de fazer no Livro de Registro dos Saberes, tendo como referência o ofício em Divina Pastora. O reconhecimento como patrimônio imaterial valoriza o conhecimento das rendeiras e a transmissão da técnica entre gerações.',
    fonte: fontes.artesanatoBrasil + ' p. 44–45 (descrição do ofício).',
    referencias: [referencias.iphan, referencias.rendeiras],
    foto: 'rendaIrlandesa',
  },
  {
    id: 'bordado-tobias-barreto',
    nome: 'Bordado de Tobias Barreto',
    tipo: 'Bordado',
    local: 'Tobias Barreto',
    resumo: 'Nos povoados de Tobias Barreto, bordadeiras criam desenhos para peças de cama, mesa e banho.',
    texto: 'Nos povoados de Tobias Barreto, o bordado para cama, mesa e banho é um ofício aprendido entre gerações e praticado em casas e associações. As bordadeiras criam desenhos e também trabalham por encomenda. No centro, lojas, o Mercado de Bordados e a Feira da Coruja dão visibilidade ao trabalho feito na região. As fábricas de confecção fazem parte da cadeia têxtil do município.',
    fonte: fontes.mercadoBordados + ' p. 21–22.',
    referencias: [referencias.feira, referencias.poloTextil],
    foto: 'tobiasBarreto',
  },
  {
    id: 'renda-de-bilro',
    nome: 'Renda de bilro',
    tipo: 'Renda',
    local: 'Poço Redondo',
    resumo: 'Bilros de madeira, alfinetes e almofada: a renda que se forma no ritmo das mãos.',
    texto: 'A renda de bilro nasce sobre uma almofada. A rendeira cruza fios enrolados em pequenas peças de madeira, os bilros, e usa alfinetes para marcar o desenho enquanto a trama cresce. Em Poço Redondo, no sertão sergipano, esse saber é transmitido entre gerações.',
    fonte: fontes.artesanatoBrasil + ' p. 53, 56; ' + fontes.mercadoBordados + ' p. 12, 15.',
    foto: 'bilroAlmofada',
  },
  {
    id: 'redende',
    nome: 'Redendê',
    tipo: 'Bordado',
    local: 'Poço Redondo',
    resumo: 'O "ponto novo" do sertão sergipano, em caminhos de mesa e panos de bandeja.',
    texto: 'O redendê é um ponto de bordado. Em Poço Redondo ele foi adotado pelas artesãs e ganhou o nome de "ponto novo". O caminho de mesa e o pano de bandeja em redendê estão entre os produtos de destaque do artesanato de Sergipe.',
    fonte: fontes.artesanatoBrasil + ' p. 56; ' + fontes.mercadoBordados + ' p. 69.',
    foto: 'redende',
  },
  {
    id: 'ponto-cruz',
    nome: 'Ponto-cruz',
    tipo: 'Bordado',
    local: '',
    resumo: 'Pequenos "x" que, juntos, desenham flores, letras e memórias em toalhas e caminhos de mesa.',
    texto: 'O ponto-cruz, também chamado de ponto de marca, forma desenhos com pequenos pontos cruzados sobre o tecido. Toalhas e caminhos de mesa em ponto-cruz aparecem entre os produtos de destaque de Sergipe, estado que tem bordado em quase todos os seus municípios.',
    fonte: fontes.baseConceitual + ' p. 35–39; ' + fontes.mercadoBordados + ' p. 37, 69.',
    foto: 'bordadoCarrossel',
    fotos: ['bordadoTrilho', 'bordadoCarrossel', 'bordadoRodaGigante'],
    leitura: ['Os bordados e crochês de Otávia', '/artigos/bordados-e-croches-de-otavia'],
  },
  {
    id: 'croche',
    nome: 'Crochê',
    tipo: 'Crochê',
    local: '',
    resumo: 'Com uma agulha e sucessivas laçadas, surgem toalhas, colchas e outras peças para a casa.',
    texto: 'No crochê, uma agulha com gancho puxa a linha de uma laçada para a próxima. Conforme os pontos se repetem, a peça ganha forma. Em Sergipe, a técnica está presente no cotidiano das famílias e também nas feiras de artesanato, em peças como toalhas, jogos americanos e outras peças para a casa.',
    fonte: fontes.baseConceitual + ' p. 41.',
    referencias: [referencias.croche],
    foto: 'crochePecaClara',
    fotos: ['crochePecaClara', 'crocheEmAndamento'],
    leitura: ['Os bordados e crochês de Otávia', '/artigos/bordados-e-croches-de-otavia'],
    relato: {
      titulo: 'O crochê entre irmãs',
      autora: 'Maria Isabella Ribeiro Chaves',
      paragrafos: [
        'O crochê representa uma das formas pelas quais o conhecimento manual pode ser construído e compartilhado dentro do ambiente familiar. Mais do que a elaboração de peças com linhas e agulhas, sua prática envolve paciência, dedicação e experiências de aprendizagem que fortalecem os vínculos entre as pessoas.',
        'Nas peças registradas, esse conhecimento possui uma história familiar especialmente significativa. O aprendizado aconteceu entre irmãs, que desenvolveram juntas suas habilidades e compartilharam descobertas ao longo do processo. Posteriormente, os conhecimentos adquiridos foram transmitidos às irmãs mais novas, permitindo que a prática continuasse dentro da própria família.',
        'Essa trajetória demonstra que a transmissão dos saberes manuais nem sempre ocorre por meio de ensinamentos formais. Muitas vezes, ela se desenvolve na convivência, na troca de experiências e no exercício coletivo de aprender e ensinar.',
        'Assim, cada ponto de crochê carrega não apenas o trabalho necessário à construção da peça, mas também a memória das relações familiares que contribuíram para sua realização. O conhecimento deixa de pertencer a uma única pessoa e passa a ser compartilhado, preservado e reinventado de mão em mão.',
      ],
    },
  },
];

export const pessoas = [
  {
    id: 'magaly',
    nome: 'Magaly',
    titulo: 'Magaly, da primeira pintura à feira de artesanato',
    local: 'Lagarto',
    tecnica: 'Bolsas, nécessaires, biscuit, pintura, crochê e bordado',
    resumo: 'Artesã desde 2006, Magaly conta a Isabella como começou com um conjunto de cozinha pintado e foi aprendendo novos ofícios.',
    entrevistadora: creditosDaEntrevista,
    foto: 'feiraLagartoBanca',
    fotos: ['feiraLagartoSantas', 'feiraLagartoPecaOval', 'feiraLagartoChapeu', 'feiraLagartoRoupas'],
    paragrafos: [
      'A primeira peça de Magaly foi um conjunto de cozinha pintado para uso próprio. Ela conta que o trabalho ainda tinha imperfeições, mas ficou bonito e chamou a atenção do marido. A pintura continuou sendo seu principal ofício por um tempo, e essa primeira peça ainda tem um significado especial para ela.',
      'Magaly fez cursos no Sebrae e também teve aulas particulares. Aprendeu bordado com a cunhada e lembra que costumava praticar ao mesmo tempo que observava a demonstração. Hoje faz bolsas, nécessaires e peças em biscuit, além de pintura, crochê e bordado.',
      'A possibilidade de produzir e vender em casa ajudou Magaly a começar. Com o tempo, as feiras levaram seu trabalho a outros públicos e a aproximaram de artesãs de outros municípios. Ela conta que os motivos das peças também podem mudar conforme o lugar, como o caju que usa em trabalhos para Aracaju.',
      'Magaly diz que o artesanato ajuda a relaxar e que sente orgulho quando alguém reconhece o acabamento de uma peça. Na entrevista, ela lembra que o preço precisa levar em conta o tempo e a dedicação de quem faz.',
    ],
    audio: {
      src: '/audio/magaly-orgulho-pelas-pecas.m4a',
      titulo: 'O orgulho de ver uma peça valorizada',
      transcricao: [
        ['Isabella', 'Quando você produz suas peças e tudo mais, qual o sentimento?'],
        ['Magaly', 'Meu sentimento é quando a pessoa pega assim, que diz “que coisa belíssima, bem feita”. Aí você tem orgulho do que você está fazendo.'],
      ],
    },
    artesasDaFeira: [
      ['Maria Alice', 'parafuso'],
      ['Eliete', 'crochê'],
      ['Katia', 'pintura'],
      ['Maria Izabel', 'crochê'],
      ['Jane', 'santas artesanais'],
      ['Neves', 'laços'],
    ],
  },
];

export const artigos = [
  {
    id: 'artesanato-em-lagarto',
    titulo: 'Artesanato em Lagarto',
    eixo: 'Trabalho e cultura',
    resumo: 'Dos saberes dos povoados às oficinas e feiras, conheça como o artesanato circula em Lagarto.',
    paragrafos: [
      'No povoado Oiteiros, mulheres aprendem a trabalhar a palha observando as artesãs da comunidade. A série Lagarteando, da Prefeitura, conta como Maria Bispo aprendeu a fazer esteiras ainda criança e como Josefa Gabriela combina o trabalho com palha e o crochê. As duas trajetórias mostram como o aprendizado em família e na comunidade se transforma em trabalho e sustento.',
      'O bordado também se organiza em grupos no município. O catálogo SergiPanos, do Sebrae, registra o trabalho das artesãs do povoado de Açuzinho com ponto-cruz, crivo e ponto cheio. No ponto-cruz, duas diagonais formam cada ponto. No crivo, parte dos fios do tecido é retirada para criar espaços vazados. No ponto cheio, pontos próximos preenchem a área do desenho.',
      'Em setembro de 2026, a Sala do Empreendedor de Lagarto promoveu uma oficina gratuita para orientar artesãs na formação dos preços. Calcular o valor de uma peça passa por considerar materiais e despesas, além do tempo de quem a produz. Em outubro, a Feira do Servidor Empreendedor abriu espaço para servidores municipais mostrarem e venderem produtos feitos por eles.',
      'A divulgação também vai além do município. Em maio de 2026, a artesã lagartense Ray Fontes levou seu trabalho ao 22º Salão do Artesanato, em São Paulo, com apoio da Sala do Empreendedor e do Sebrae Sergipe. No fim de novembro, a Secretaria Municipal da Cultura divulgou a habilitação parcial do Edital Iwilmar Gonçalves (nº 11/2026), que incluiu o artesanato entre as categorias do Ciclo 2 da Política Nacional Aldir Blanc de Fomento à Cultura (PNAB).',
    ],
    fonte: fontes.baseConceitual + ' Seções sobre bordado e renda.',
    referencias: [
      ['Prefeitura de Lagarto · Artesãs do povoado Oiteiros', 'https://lagarto.se.gov.br/noticias/lagarteando-entre-palhas-hist%C3%B3rias-e-gera%C3%A7%C3%B5es-o-legado-das-artes%C3%A3s-do-povoado-oiteiros'],
      ['Sebrae · SergiPanos, bordadeiras de Açuzinho', 'https://sebrae.com.br/Sebrae/Portal%20Sebrae/UFs/SE/Anexos/Cat%C3%A1logo%20-%20SergiPanos.pdf#page=26'],
      ['Prefeitura de Lagarto · Oficina de precificação para artesãs', 'https://lagarto.se.gov.br/noticias/prefeitura-de-lagarto-promove-oficina-gratuita-de-precifica%C3%A7%C3%A3o-para-artes%C3%A3s-do-munic%C3%ADpio'],
      ['Prefeitura de Lagarto · Feira do Servidor Empreendedor', 'https://lagarto.se.gov.br/noticias/m%C3%AAs-do-servidor-empreendedorismo-dos-servidores-municipais-ganha-espa%C3%A7o-em-feira-promovida'],
      ['Prefeitura de Lagarto · Participação no 22º Salão do Artesanato', 'https://lagarto.se.gov.br/noticias/artesanato-lagartense-conquista-espa%C3%A7o-no-22%C2%BA-sal%C3%A3o-do-artesanato-e-leva-cultura-do'],
      ['Prefeitura de Lagarto · Resultado parcial do Edital Iwilmar Gonçalves', 'https://lagarto.se.gov.br/noticias/secult-divulga-resultado-parcial-do-edital-iwilmar-gon%C3%A7alves-e-atualiza-cronograma-da-pnab'],
    ],
  },
  {
    id: 'bordados-e-croches-de-otavia',
    titulo: 'Os bordados e crochês de Otávia',
    eixo: 'Memória de família',
    resumo: 'Os retalhos em que Otávia praticava seus pontos guardam uma história de aprendizagem.',
    paragrafos: [
      'Segundo o relato da professora Rosana Rocha Siqueira, os bordados e crochês antigos de sua família foram feitos por sua mãe, Otávia da Rocha Siqueira. Entre os materiais guardados estão amostras com mais de 60 anos e utensílios de trabalho com mais de 40 anos.',
    ],
    secoes: [
      {
        titulo: 'Aprender em retalhos',
        texto: 'Quando o tecido novo pesava no orçamento, Otávia praticava em pequenos retalhos. Ela fazia uma amostra para aprender o ponto e, depois, usava o que havia aprendido em outras peças.',
        fotos: ['otaviaRetalhosColoridos', 'otaviaAmostrasVazadas', 'otaviaAmostrasComBordas'],
      },
      {
        titulo: 'Materiais do acervo familiar',
        fotos: ['otaviaBastidores', 'otaviaCrocheComAgulhas', 'otaviaPecasECaderno'],
      },
      {
        titulo: 'O avesso e o acabamento',
        texto: 'Para Rosana, o avesso também merece atenção. É ali que se vê o caminho da linha e o cuidado com o acabamento. Às vezes, quem conhece o ofício vira a peça para examinar o avesso antes de admirar o desenho da frente.',
        fotos: ['acervoAvessoFloral', 'acervoFaixasBordadas', 'acervoBordadoFundoPreto'],
      },
    ],
    fonte: 'Relato de Rosana Rocha Siqueira, compartilhado com a equipe em 2026. Além do bordado sobre fundo preto, Rosana cita tapetes de retalhos e trabalhos em ponto-cruz sobre tecido telado de autoria desconhecida.',
  },
  {
    id: 'tempo-do-fazer',
    titulo: 'O tempo do fazer',
    eixo: 'Tempo e trabalho',
    resumo: 'O que o trabalho manual nos ensina sobre duração, valor e atenção?',
    foto: 'bilroAlmofada',
    paragrafos: [
      'Antes de aparecer na feira ou sobre uma mesa, a peça passa por muitas decisões. A artesã escolhe a linha, prepara o desenho, testa os pontos e ajusta o acabamento. Cada etapa pede tempo e um conhecimento adquirido pela prática.',
      'O estudo do Sebrae e da ESPM registra que bordadeiras de Tobias Barreto criam seus próprios desenhos e também trabalham por encomenda. Ao observar uma peça pronta, vale reparar no desenho e imaginar as etapas de trabalho que ficaram guardadas nele.',
    ],
    fonte: fontes.mercadoBordados + ' p. 21–22.',
  },
  {
    id: 'de-ponto-em-ponto',
    titulo: 'De ponto em ponto',
    eixo: 'Transmissão',
    resumo: 'Aprender com a mãe, a avó ou a vizinha aproxima gerações.',
    foto: 'pontoCruz',
    paragrafos: [
      'Quem aprende um ponto costuma acompanhar de perto o movimento das mãos. Repetir o gesto, desfazer quando a linha repuxa e tentar de novo são partes desse aprendizado. Às vezes, uma dúvida vira conversa sobre quem ensinou aquele mesmo ponto anos antes.',
      'Em Divina Pastora, a transmissão do ofício entre rendeiras ajuda a manter viva a renda irlandesa. A Rede Artesol também registra o trabalho coletivo de recuperação de pontos na associação local. Ensinar é uma forma de preservar a técnica e deixar espaço para que ela continue mudando.',
    ],
    referencias: [referencias.rendeiras],
  },
  {
    id: 'novas-maos',
    titulo: 'Novas mãos, antigos saberes',
    eixo: 'Novas gerações',
    resumo: 'A agulha pode abrir espaço para uma pausa nas telas e para aprender em companhia.',
    foto: 'maosCroche',
    paragrafos: [
      'Muitas mulheres aprenderam a bordar, rendar ou crochetar em casa e fizeram desses saberes uma fonte de renda. Em Divina Pastora, o trabalho das rendeiras mostra como aprender, criar e ensinar podem fazer parte de um mesmo ofício.',
      'Para quem passa boa parte do dia diante de uma tela, começar uma peça de crochê pode ser um jeito de mudar o ritmo. Contar as laçadas e acertar a tensão da linha pede atenção ao que acontece nas mãos. Aprender em companhia ainda dá espaço para trocar dicas e ouvir as histórias de quem já faz.',
      'Esses saberes também encontram espaço nas feiras. Em 2024, o crochê esteve entre as técnicas apresentadas por artesãs de Sergipe na Feira Nacional de Artesanato e Cultura (Fenacce).',
    ],
    referencias: [referencias.iphan, referencias.croche],
  },
  {
    id: 'tecnologia-ponte',
    titulo: 'Tecnologia como ponte',
    eixo: 'Tecnologia',
    resumo: 'Como fotos, vídeos e catálogos ajudam a conhecer um ofício de perto.',
    foto: 'mercado',
    paragrafos: [
      'Uma fotografia de perto deixa ver a textura. Um vídeo mostra a ordem de um gesto. Num catálogo, esses registros ganham contexto quando a legenda diz quem fez a peça, qual foi a técnica e de onde veio o material.',
      'Um acervo digital também pode indicar caminhos para conhecer o ofício em pessoa. A Rede Artesol, por exemplo, reúne informações sobre a associação de rendeiras de Divina Pastora e ajuda o público a encontrar quem pratica e compartilha esse saber.',
    ],
    referencias: [referencias.rendeiras],
  },
  {
    id: 'casinhas-artesanais',
    titulo: 'Casinhas artesanais',
    eixo: 'Memória e território',
    resumo: 'Embalagens e cartolina ganham a forma de casas e igrejas do interior de Sergipe.',
    autora: 'Maria Isabella Ribeiro Chaves',
    foto: 'casinhasConjunto',
    fotos: ['casinhasFachada', 'casinhasIgreja', 'casinhasTelhado'],
    paragrafos: [
      'A confecção de casinhas artesanais a partir de materiais reutilizados representa uma manifestação de criatividade que também carrega elementos da identidade cultural sergipana. Produzidas com caixas de cosméticos, embalagens, cartolina e outros materiais presentes no cotidiano, essas miniaturas reproduzem características das construções encontradas no interior de Sergipe, transformando objetos simples em representações da arquitetura e da memória local.',
      'Mais do que construções imaginárias, algumas dessas peças são inspiradas em casas que realmente existem, incluindo residências de moradores da região e igrejas que fazem parte da paisagem e da história das comunidades. Cada detalhe, desde o formato dos telhados até as portas, janelas e fachadas, procura representar elementos dessas construções, preservando, em pequena escala, referências de lugares conhecidos e vivenciados pela população.',
      'Essa prática artesanal estabelece uma relação entre criatividade, memória afetiva e pertencimento territorial. Ao reproduzir casas e igrejas presentes no cotidiano das comunidades, as miniaturas tornam-se registros materiais de espaços que carregam histórias, lembranças e significados para seus moradores.',
      'Além de valorizar o reaproveitamento de materiais, essas produções demonstram como o fazer manual pode contribuir para a representação e a preservação de referências culturais locais. Dessa maneira, as casinhas artesanais ultrapassam sua função decorativa e passam a expressar aspectos da sergipanidade, revelando como a identidade de uma comunidade também pode ser reconhecida nas construções, nos lugares e nas memórias que fazem parte de sua história.',
    ],
  },
  {
    id: 'pintura-em-vidro',
    titulo: 'Pintura artesanal em vidro',
    eixo: 'Arte e memória',
    resumo: 'Uma cena de infância e uma imagem de fé mostram duas possibilidades da pintura em vidro.',
    autora: 'Maria Isabella Ribeiro Chaves',
    fotos: ['pinturaVidroCenaInfantil', 'pinturaVidroCenaReligiosa'],
    paragrafos: [
      'A pintura artesanal em vidro é uma expressão artística que transforma superfícies transparentes em composições ricas em cores, formas e detalhes. Por meio de traços cuidadosamente definidos e da aplicação de tintas apropriadas, são criadas imagens que unem criatividade, delicadeza e habilidade manual.',
      'As peças registradas apresentam duas composições distintas: uma cena de infância, representada por uma menina em meio à natureza, e uma imagem religiosa, que retrata Jesus diante de uma porta. Ambas revelam a diversidade de temas que podem ser trabalhados por meio dessa técnica, desde representações do cotidiano até manifestações de fé.',
      'Mais do que elementos decorativos, essas pinturas representam o cuidado dedicado a cada traço e a valorização de uma forma de expressão artesanal que pode permanecer presente nos ambientes familiares ao longo do tempo.',
    ],
  },
];

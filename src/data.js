// Conteúdo editorial. As técnicas usam informações das fontes listadas em `fontes`;
// as vozes continuam demonstrativas até haver entrevistas autorizadas.

// Dados do projeto: os campos entre colchetes devem ser preenchidos pela equipe.
export const projeto = {
  nome: 'De ponto em ponto',
  slogan: 'Faça parte da nossa história',
  disciplina: '[nome da disciplina]',
  professora: '[nome da professora]',
  instituicao: 'Instituto Federal de Sergipe (IFS)',
  campus: '[campus]',
  periodo: '[ano/semestre]',
  email: '[e-mail de contato da equipe]',
};

export const equipe = [
  { nome: '[Nome do integrante]', papel: '[função na equipe]' },
  { nome: '[Nome do integrante]', papel: '[função na equipe]' },
  { nome: '[Nome do integrante]', papel: '[função na equipe]' },
];

// Fotos de licença livre (Wikimedia Commons). Substituir por registros da equipe quando houver.
export const fotos = {
  maosCroche: {
    src: '/fotos/maos-croche.jpg',
    alt: 'Mãos de uma senhora fazendo crochê com linha branca',
    legenda: 'Mãos que fazem crochê',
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
  crocheToalha: {
    src: '/fotos/croche-toalha.jpg',
    alt: 'Detalhe de toalha de crochê com linhas coloridas',
    legenda: 'Toalha de crochê, imagem ilustrativa',
    credito: 'Salil Kumar Mukherjee',
    licenca: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Crochet_tablecloth.jpg',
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

// `local` vazio quando a fonte não indica um município específico.
export const tecnicas = [
  {
    id: 'renda-irlandesa',
    nome: 'Renda irlandesa',
    tipo: 'Renda',
    local: 'Divina Pastora',
    resumo: 'Patrimônio imaterial do Brasil desde 2008: um saber passado de mãe para filha.',
    texto: 'Divina Pastora é o principal polo de produção de renda irlandesa no Brasil, com mais de uma centena de rendeiras. Em 2008, o modo de fazer local entrou no Livro de Registro dos Saberes do Iphan e foi reconhecido como patrimônio cultural imaterial brasileiro. A técnica é aprendida ainda na infância e passa de geração em geração.',
    fonte: fontes.artesanatoBrasil + ' p. 42–44.',
    foto: null,
  },
  {
    id: 'bordado-tobias-barreto',
    nome: 'Bordado de Tobias Barreto',
    tipo: 'Bordado',
    local: 'Tobias Barreto',
    resumo: 'Cama, mesa e banho bordados à mão nos povoados da cidade conhecida como capital do bordado.',
    texto: 'Em Tobias Barreto, a produção artesanal de tecidos bordados para cama, mesa e banho é uma atividade tradicional, feita em casa ou em associações, com o repasse de experiências de mãe para filha. As próprias bordadeiras criam os desenhos. A cidade também reúne fábricas de confecção, lojas e uma feira tradicional.',
    fonte: fontes.mercadoBordados + ' p. 21–22.',
    foto: 'tobiasBarreto',
  },
  {
    id: 'renda-de-bilro',
    nome: 'Renda de bilro',
    tipo: 'Renda',
    local: 'Poço Redondo',
    resumo: 'Bilros de madeira, alfinetes e almofada: a renda que se forma no ritmo das mãos.',
    texto: 'A renda de bilro é feita sobre uma almofada, cruzando fios presos a pequenas peças de madeira, os bilros. Em Sergipe, Poço Redondo é conhecido por essa renda. Diferente do bordado, a renda não precisa de um tecido de base: ela é uma trama que se sustenta sozinha.',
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
    foto: null,
  },
  {
    id: 'ponto-cruz',
    nome: 'Ponto-cruz',
    tipo: 'Bordado',
    local: '',
    resumo: 'Pequenos "x" que, juntos, desenham flores, letras e memórias em toalhas e caminhos de mesa.',
    texto: 'O ponto-cruz, também chamado de ponto de marca, forma desenhos com pequenos pontos cruzados sobre o tecido. Toalhas e caminhos de mesa em ponto-cruz aparecem entre os produtos de destaque de Sergipe, estado que tem bordado em quase todos os seus municípios.',
    fonte: fontes.baseConceitual + ' p. 35–39; ' + fontes.mercadoBordados + ' p. 37, 69.',
    foto: 'pontoCruz',
  },
  {
    id: 'croche',
    nome: 'Crochê',
    tipo: 'Crochê',
    local: '',
    resumo: 'Uma agulha, uma linha e muita paciência: o gesto repetido que vira toalha, colcha e afeto.',
    texto: 'O crochê é feito com uma única agulha de ponta curva, que puxa a linha em laçadas sucessivas. É uma das técnicas mais populares entre as mulheres brasileiras e, hoje, também atrai quem busca um tempo longe das telas.',
    fonte: fontes.baseConceitual + ' p. 43; ' + fontes.mercadoBordados + ' p. 16–17.',
    foto: 'crocheToalha',
  },
];

export const pessoas = [
  { id: 'voz-01', nome: 'Voz do acervo 01', local: 'Divina Pastora', tecnica: 'Renda irlandesa' },
  { id: 'voz-02', nome: 'Voz do acervo 02', local: 'Tobias Barreto', tecnica: 'Bordado' },
  { id: 'voz-03', nome: 'Voz do acervo 03', local: 'Poço Redondo', tecnica: 'Renda de bilro' },
  { id: 'voz-04', nome: 'Voz do acervo 04', local: 'Aracaju', tecnica: 'Crochê' },
];

export const artigos = [
  { id: 'tempo-do-fazer', titulo: 'O tempo do fazer', eixo: 'Tempo e trabalho', resumo: 'O que o trabalho manual nos ensina sobre duração, valor e atenção?' },
  { id: 'de-ponto-em-ponto', titulo: 'De ponto em ponto', eixo: 'Transmissão', resumo: 'Aprender com a mãe, a avó, a vizinha: vínculos, práticas e memória.' },
  { id: 'novas-maos', titulo: 'Novas mãos, antigos saberes', eixo: 'Novas gerações', resumo: 'Por que tanta gente volta à agulha para fugir das telas e reencontrar a concentração?' },
  { id: 'tecnologia-ponte', titulo: 'Tecnologia como ponte', eixo: 'Tecnologia', resumo: 'Possibilidades e limites do digital na preservação de saberes.' },
];

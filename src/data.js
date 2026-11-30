// Conteúdo editorial. As técnicas usam informações das fontes listadas em `fontes`;
// as vozes continuam demonstrativas até haver entrevistas autorizadas.

// Preencha os campos quando a equipe confirmar os dados.
export const projeto = {
  nome: 'De ponto em ponto',
  slogan: 'Faça parte da nossa história',
  disciplina: 'Gerência de Projetos',
  curso: 'Bacharelado em Sistemas de Informação',
  professora: 'Rosana Rocha Siqueira',
  instituicao: 'Instituto Federal de Sergipe (IFS)',
  campus: 'Lagarto',
  periodo: '',
  email: import.meta.env.VITE_CONTATO_EMAIL?.trim() || '',
};

export const equipe = [
  {
    nome: 'Adrielly Santos Maranduba',
    papel: 'Pesquisa e Conteúdo Cultural',
    foto: '/fotos/equipe/adrielly.jpg',
    enquadramento: '50% 48%',
  },
  { nome: 'Felipe Barbosa Brito', papel: 'Gerência de Projeto' },
  { nome: 'Felipe Menezes da Silva', papel: 'UX/UI Design e Identidade Visual' },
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

// Fotos de licença livre (Wikimedia Commons). Substituir por registros da equipe quando houver.
export const fotos = {
  rendaIrlandesa: null,
  redende: null,
  ifs: null,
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

export const referencias = {
  iphan: ['Iphan · Registro do modo de fazer renda irlandesa', 'https://bcr.iphan.gov.br/acoes-de-salvaguarda/registro-do-modo-de-fazer-renda-irlandesa-tendo-como-referencia-o-oficio-em-divina-pastora-se-como-patrimonio-cultural-do-brasil/'],
  rendeiras: ['Rede Artesol · Associação de rendeiras de Divina Pastora', 'https://redeartesol.org.br/rede/asderen/'],
  feira: ['Assembleia Legislativa de Sergipe · Feira da Coruja', 'https://al.se.leg.br/feiras-livres-contribuem-com-a-economia-local-fortalecem-a-cultura-em-sergipe/'],
  poloTextil: ['Governo de Sergipe · Polo têxtil de Tobias Barreto', 'https://sergipe.se.gov.br/vge/noticia/tobias_barreto_fortalece_vocacao_textil_com_industrias_incentivadas_pelo_governo_de_sergipe'],
  croche: ['Governo de Sergipe · Crochê de Poço Verde na Fenacce', 'https://www.se.gov.br/vge/noticia/sergipe_alcanca_2_posicao_no_ranking_de_vendas_da_6_fenacce'],
};

// `local` vazio quando a fonte não indica um município específico.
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
    foto: 'pontoCruz',
  },
  {
    id: 'croche',
    nome: 'Crochê',
    tipo: 'Crochê',
    local: 'Poço Verde',
    resumo: 'Com uma agulha e sucessivas laçadas, surgem toalhas, colchas e outras peças para a casa.',
    texto: 'No crochê, uma agulha com gancho puxa a linha de uma laçada para a próxima. Conforme os pontos se repetem, a peça ganha forma. Em Poço Verde, a técnica aparece em peças para mesa posta como as que a artesã Elaine Santana apresentou na Feira Nacional de Artesanato e Cultura do Ceará, em 2024.',
    fonte: fontes.baseConceitual + ' p. 41.',
    referencias: [referencias.croche],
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
      'Esses saberes também encontram espaço nas feiras. Em 2024, a artesã Elaine Santana, de Poço Verde, apresentou peças de crochê para mesa posta na Fenacce, no Ceará.',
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
];

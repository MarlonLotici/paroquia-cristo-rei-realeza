'use strict';

const path = require('node:path');
const fs = require('node:fs');

// Content-types lidos publicamente pelo site (frontend Next.js).
const PUBLIC_READ = [
  'api::noticia.noticia',
  'api::capela.capela',
  'api::horario-missa.horario-missa',
  'api::config-home.config-home',
  'api::historia.historia',
  'api::padre-ludovico.padre-ludovico',
  'api::contato.contato',
  'api::dizimo.dizimo',
  'api::oracao.oracao',
  'api::curiosidade.curiosidade',
  'api::foto-galeria.foto-galeria',
  'api::carismaticos.carismaticos',
  'api::encomenda-missa.encomenda-missa',
];

// Content-types que o público pode CRIAR (não ler) — ex.: formulário de pedido de missa.
const PUBLIC_CREATE = ['api::pedido-missa.pedido-missa'];

// Canal do YouTube da paróquia (Pascom Realeza) — usado no carrossel de missas.
const YOUTUBE_CANAL_PADRAO = 'UCrWmZHY-bsKUsJD36NRks3A';

// Biografia oficial do Padre Ludovico Redin, fornecida pela comunidade.
const DADOS_PADRE_LUDOVICO = {
  nome: 'Padre Ludovico Redin',
  subtitulo: 'De Pioneiro a Guardião da Nossa Fé',
  tituloDestaque: '1º Pároco de Realeza',
  resumo:
    'A história de Realeza guarda com profundo carinho e respeito a memória do Padre Ludovico Redin, o primeiro sacerdote a fincar as raízes da organização pastoral em nossas terras. Homem de fé inabalável, dinamismo incansável e forte personalidade, foi uma daquelas figuras marcantes que não passavam indiferentes por onde cruzavam.',
  desbravadorTitulo: 'O Espírito Desbravador e Realizador',
  desbravadorTexto:
    'Antes de sua chegada ao Paraná, Pe. Ludovico já trazia no currículo a marca de um grande construtor de comunidades. No Rio Grande do Sul, onde atuou em comunidades como Sertão e Paulo Bento, foi responsável por erguer colégios e hospitais. Sua trajetória intensa e por vezes polêmica no RS — imortalizada na literatura regional no livro "A Maldição do Padre", de Camilo Simon — revelava o perfil de um líder dedicado ao progresso do povo, mesmo quando enfrentava incompreensões e opositores.\n\nTrazendo essa mesma energia realizadora para o Sudoeste do Paraná, Pe. Ludovico encontrou em Realeza o solo fértil para semear a palavra de Deus. Antes da fundação oficial da paróquia e do município, a região era atendida por sacerdotes itinerantes vindos de centros vizinhos, como Francisco Beltrão e Ampére. Conforme o povoado foi se organizando, ele assumiu a liderança religiosa local, organizou as primeiras missas regulares, auxiliou na estruturação da Igreja Matriz Cristo Rei e ajudou a criar as primeiras capelas do interior, fixando a presença da Igreja Católica no município.',
  bencaoTitulo: 'A Bênção contra os Temporais',
  bencaoTexto:
    'Uma das marcas mais vivas da memória oral dos pioneiros de Realeza é a lembrança das bênçãos contra as tempestades. Nas décadas de 1960 e 1970, o Sudoeste do Paraná sofria com frequência vendavais e temporais severos, que devastavam as lavouras e as primeiras casas de madeira. Nesses momentos de aflição, a população recorria ao Padre Ludovico.\n\nA tradição local conta que ele subia aos pontos mais altos da cidade, ou se colocava em frente à Matriz, com o Santíssimo Sacramento ou uma cruz, e abençoava os quatro cantos do município, invocando a proteção de Deus contra os temporais e granizos. Para os pioneiros, suas orações fervorosas eram vistas como um verdadeiro escudo de proteção sobre a cidade — um gesto que alimentou, por gerações, o respeito e a admiração do povo por ele.',
  legadoTitulo: 'O Legado Vivo: Centro Juvenil Padre Ludovico Redin',
  legadoTexto:
    'Em Realeza, seu nome tornou-se sinônimo de acolhimento e dedicação aos mais jovens. Padre Ludovico acreditava que uma comunidade só seria forte no futuro se cuidasse e educasse suas crianças e jovens no presente — e foi esse trabalho pioneiro que lançou os alicerces do que mais tarde se consolidaria como o Centro Juvenil Padre Ludovico Redin.\n\nHoje, a instituição que leva seu nome segue transformando a vida de centenas de crianças e adolescentes da cidade por meio de oficinas de música, teatro, dança e reforço pedagógico. É a ponte viva entre passado e presente: o padre que chegou como pioneiro para abençoar as famílias e cuidar dos jovens deu nome à casa que, décadas depois, continua mudando vidas pela arte, pela cultura e pela educação.',
  encerramentoTitulo: 'Gratidão Eterna',
  encerramentoTexto:
    'A Paróquia Cristo Rei celebra a vida e a missão do Padre Ludovico Redin. Sua história nos ensina que as grandes obras exigem coragem, fé e perseverança. Que o seu exemplo de doação continue a inspirar nossa comunidade a caminhar junta na fé e no amor ao próximo.',
  citacao: '"A memória dos justos é abençoada." — Provérbios 10, 7',
};

// Conteúdo oficial da história da paróquia, fornecido pela comunidade.
const DADOS_HISTORIA = {
  titulo: 'Nossa História',
  resumo:
    'A história da Paróquia Cristo Rei se confunde com a própria história da colonização e do desenvolvimento de Realeza.',
  introTitulo: 'Uma Caminhada de Fé, Trabalho e Comunidade',
  introTexto:
    'A história da Paróquia Cristo Rei se confunde com a própria história da colonização e do desenvolvimento de Realeza. Quando os primeiros pioneiros chegaram a estas terras no Sudoeste do Paraná, trouxeram na bagagem a esperança de construir um futuro e a fé inabalável que reuniu as primeiras famílias em torno da oração, da Palavra e da celebração da Eucaristia.\n\nO crescimento da comunidade exigiu passos mais firmes. O pequeno núcleo inicial de fiéis deu lugar a uma comunidade organizada, culminando na criação e consolidação da Paróquia sob a proteção de Cristo Rei do Universo, patrono que nos lembra diariamente que o verdadeiro reinado de Jesus se manifesta no amor, no serviço e na fraternidade.',
  marcoAno: '1972',
  marcoTitulo: 'A Presença e o Carisma Cavanis',
  marcoTexto:
    'Um marco fundamental na trajetória de nossa Paróquia ocorreu a partir de 1972, quando os sacerdotes da Congregação das Escolas de Caridade (Padres Cavanis) assumiram o trabalho pastoral em Realeza. Com o empenho de padres pioneiros como Pe. Marcelo Quilici e Pe. Lívio Donati, e com a colaboração ativa de lideranças locais, a vida paroquial ganhou um forte impulso vocacional e educacional.\n\nDessa parceria entre a fé do povo realezense e o carisma dos fundadores Veneráveis Pe. Antônio e Pe. Marcos Cavanis, nasceu também o Seminário Nossa Senhora Aparecida. A preocupação com a acolhida, a orientação dos jovens e a formação cristã tornou-se uma marca registrada da atuação paroquial, gerando inúmeras vocações e formando gerações de fiéis comprometidos com o Evangelho.',
  pilaresTitulo: 'A Matriz e as Comunidades',
  pilaresTexto:
    'Inserida no território da Diocese de Palmas-Francisco Beltrão, a Paróquia Cristo Rei é o coração espiritual de Realeza. Ela se articula através da Igreja Matriz e de dezenas de comunidades e capelas espalhadas pelo setor urbano e pelas linhas do interior. Mais do que uma estrutura física, a Paróquia é uma "casa de casas":',
  pilares: [
    {
      titulo: 'Lugar de Oração e Encontro',
      texto: 'Onde celebramos os sacramentos da vida cristã, desde o Batismo até o Matrimônio.',
      icone: 'oracao',
    },
    {
      titulo: 'Formação e Catequese',
      texto: 'Espaço contínuo de aprendizado e vivência da fé para crianças, jovens e adultos.',
      icone: 'catequese',
    },
    {
      titulo: 'Ação Pastoral e Social',
      texto: 'Atuação viva por meio de diversas pastorais, movimentos e serviços que estendem a mão aos mais necessitados e acolhem a juventude.',
      icone: 'social',
    },
  ],
  missaoTitulo: 'Nossa Missão Hoje',
  missaoTexto:
    'Olhando para o passado com gratidão e para o futuro com esperança, a Paróquia Cristo Rei continua firme em seu propósito de ser sal da terra e luz do mundo. Guiados pelo exemplo dos nossos pioneiros, sob a orientação pastoral dos nossos sacerdotes e com a força viva dos leigos e leigas, seguimos construindo uma igreja viva, acolhedora e missionária.',
  citacao:
    '"Viva Cristo Rei!" — Que o Senhor da vida e da história continue abençoando cada família, cada comunidade e cada fiel que faz parte desta linda trajetória de fé.',
};

async function grantPublicRead(strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  for (const uid of PUBLIC_READ) {
    const kind = strapi.contentType(uid)?.kind || 'collectionType';
    const actions = kind === 'singleType' ? ['find'] : ['find', 'findOne'];
    for (const action of actions) {
      const actionId = `${uid}.${action}`;
      const existing = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action: actionId, role: publicRole.id } });
      if (!existing) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { action: actionId, role: publicRole.id },
        });
        strapi.log.info(`[permissões públicas] habilitado: ${actionId}`);
      }
    }
  }
}

async function grantPublicCreate(strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!publicRole) return;

  for (const uid of PUBLIC_CREATE) {
    const actionId = `${uid}.create`;
    const existing = await strapi
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action: actionId, role: publicRole.id } });
    if (!existing) {
      await strapi.query('plugin::users-permissions.permission').create({
        data: { action: actionId, role: publicRole.id },
      });
      strapi.log.info(`[permissões públicas] habilitado (criação): ${actionId}`);
    }
  }
}

// Cria conteúdo de exemplo apenas se ainda não houver notícias (banco novo).
// A secretaria pode editar/excluir tudo isso pelo painel depois.
async function seedExampleData(strapi) {
  const jaTemDados = await strapi.documents('api::noticia.noticia').count();
  if (jaTemDados > 0) return;

  strapi.log.info('[seed] Banco vazio — criando conteúdo de exemplo...');

  // Configurações gerais do site (single type)
  await strapi.documents('api::config-home.config-home').create({
    status: 'published',
    data: {
      heroTitulo: 'Paróquia Cristo Rei',
      heroFrase: 'Uma comunidade de fé, esperança e amor em Realeza — PR.',
      heroCtaTexto: 'Ver horários de missa',
      heroCtaLink: '/horarios',
      youtubeCanalId: '',
      instagram: 'https://instagram.com/',
      facebook: 'https://facebook.com/',
      youtube: 'https://youtube.com/',
      whatsapp: '',
      telefone: '(46) 0000-0000',
      email: 'contato@paroquiacristorei.com.br',
      endereco: 'Realeza — Paraná',
    },
  });

  // Capelas / comunidades
  const matriz = await strapi.documents('api::capela.capela').create({
    status: 'published',
    data: {
      nome: 'Igreja Matriz Cristo Rei',
      slug: 'igreja-matriz-cristo-rei',
      endereco: 'Centro, Realeza — PR',
      bairro: 'Centro',
      ehMatriz: true,
      ordem: 0,
      responsavel: 'Pároco',
    },
  });

  const saoJose = await strapi.documents('api::capela.capela').create({
    status: 'published',
    data: {
      nome: 'Capela São José',
      slug: 'capela-sao-jose',
      bairro: 'Bairro São José',
      ehMatriz: false,
      ordem: 1,
    },
  });

  // Horários de missa
  const horarios = [
    { diaSemana: 'Domingo', horario: '08:00', capela: matriz.documentId, tipo: 'Missa', ordem: 0 },
    { diaSemana: 'Domingo', horario: '19:00', capela: matriz.documentId, tipo: 'Missa', ordem: 1 },
    { diaSemana: 'Sábado', horario: '19:00', capela: matriz.documentId, tipo: 'Missa', ordem: 2 },
    { diaSemana: 'Quarta-feira', horario: '19:30', capela: matriz.documentId, tipo: 'Novena', ordem: 3 },
    { diaSemana: 'Domingo', horario: '09:30', capela: saoJose.documentId, tipo: 'Missa', ordem: 4 },
  ];
  for (const h of horarios) {
    await strapi.documents('api::horario-missa.horario-missa').create({
      status: 'published',
      data: h,
    });
  }

  // Notícias
  const noticias = [
    {
      titulo: 'Bem-vindo ao novo site da Paróquia Cristo Rei',
      slug: 'bem-vindo-ao-novo-site',
      resumo: 'Agora nossa comunidade tem um espaço online para acompanhar horários, notícias e eventos.',
      conteudo:
        'É com alegria que apresentamos o novo site da Paróquia Cristo Rei de Realeza. Aqui você encontra os horários de missa, notícias, a agenda de eventos, informações sobre as capelas e muito mais.\n\nAcompanhe-nos também nas redes sociais e participe da vida da nossa comunidade.',
      data: '2026-07-20',
      destaque: true,
    },
    {
      titulo: 'Novena em honra ao nosso padroeiro',
      slug: 'novena-padroeiro',
      resumo: 'Participe da novena de preparação para a festa de Cristo Rei.',
      conteudo:
        'Convidamos toda a comunidade para a novena em honra a Cristo Rei, nosso padroeiro. As celebrações acontecem na Igreja Matriz.\n\nVenha rezar conosco e fortalecer sua fé.',
      data: '2026-07-15',
      destaque: false,
    },
    {
      titulo: 'Campanha de arrecadação para famílias',
      slug: 'campanha-arrecadacao-familias',
      resumo: 'A Pastoral Social organiza arrecadação de alimentos para famílias necessitadas.',
      conteudo:
        'A Pastoral Social da nossa paróquia está organizando uma campanha de arrecadação de alimentos não perecíveis. As doações podem ser entregues na secretaria paroquial.\n\nSua solidariedade faz a diferença!',
      data: '2026-07-10',
      destaque: false,
    },
  ];
  for (const n of noticias) {
    await strapi.documents('api::noticia.noticia').create({ status: 'published', data: n });
  }

  // História da paróquia (single type)
  await strapi.documents('api::historia.historia').create({
    status: 'published',
    data: DADOS_HISTORIA,
  });

  // Padre Ludovico (single type)
  await strapi.documents('api::padre-ludovico.padre-ludovico').create({
    status: 'published',
    data: DADOS_PADRE_LUDOVICO,
  });

  // Contato (single type)
  await strapi.documents('api::contato.contato').create({
    status: 'published',
    data: {
      endereco: 'Igreja Matriz Cristo Rei — Centro, Realeza — PR',
      telefone: '(46) 0000-0000',
      whatsapp: '',
      email: 'contato@paroquiacristorei.com.br',
      horarioSecretaria: 'Segunda a sexta, das 8h às 11h30 e das 13h30 às 17h.',
      mapaEmbedUrl: '',
    },
  });

  // Dízimo (single type)
  await strapi.documents('api::dizimo.dizimo').create({
    status: 'published',
    data: {
      titulo: 'Dízimo e Ofertas',
      texto:
        'O dízimo é um gesto de amor e gratidão a Deus, e ajuda a manter as atividades e obras da nossa paróquia.\n\nVocê pode contribuir por PIX ou depósito bancário usando os dados abaixo.',
      pixTipo: 'CNPJ',
      pixChave: '00.000.000/0001-00',
      beneficiario: 'Paróquia Cristo Rei',
      banco: '',
      agencia: '',
      conta: '',
    },
  });

  strapi.log.info('[seed] Conteúdo de exemplo criado com sucesso.');
}

// Seed independente de Orações e Curiosidades (idempotente por coleção).
async function seedOracoesCuriosidades(strapi) {
  const totalOracoes = await strapi.documents('api::oracao.oracao').count();
  if (totalOracoes === 0) {
    const oracoes = [
      {
        titulo: 'Oração a Cristo Rei',
        texto:
          'Ó Cristo Jesus, eu vos reconheço por Rei universal. Tudo o que foi criado, para vós foi feito. Exercei sobre mim todos os vossos direitos. Renovo as promessas do meu Batismo, renunciando a Satanás, às suas pompas e às suas obras, e prometo viver como bom cristão. Amém.',
        referencia: 'Tradicional',
        ordem: 0,
      },
      {
        titulo: 'Pai Nosso',
        texto:
          'Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.',
        referencia: 'Mt 6, 9-13',
        ordem: 1,
      },
      {
        titulo: 'Ave-Maria',
        texto:
          'Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.',
        referencia: 'Tradicional',
        ordem: 2,
      },
    ];
    for (const o of oracoes) {
      await strapi.documents('api::oracao.oracao').create({ status: 'published', data: o });
    }
    strapi.log.info('[seed] Orações de exemplo criadas.');
  }

  const totalCuriosidades = await strapi.documents('api::curiosidade.curiosidade').count();
  if (totalCuriosidades === 0) {
    const curiosidades = [
      { titulo: 'Por que "Cristo Rei"?', texto: 'A festa de Cristo Rei encerra o Ano Litúrgico e celebra Jesus como Rei do Universo.', ordem: 0 },
      { titulo: 'As cores litúrgicas', texto: 'Verde é tempo comum, roxo é penitência, branco é festa e vermelho lembra o Espírito Santo e os mártires.', ordem: 1 },
      { titulo: 'O sinal da cruz', texto: 'É a oração mais simples e antiga: professa a Trindade e a nossa fé em poucas palavras.', ordem: 2 },
      { titulo: 'Domingo, dia do Senhor', texto: 'Celebramos a Ressurreição de Jesus todo domingo — por isso é o principal dia de missa.', ordem: 3 },
      { titulo: 'O que é a Novena?', texto: 'São nove dias de oração em preparação para uma festa ou pedido especial.', ordem: 4 },
      { titulo: 'A araucária de Realeza', texto: 'Símbolo da nossa região, a araucária lembra firmeza, longevidade e as raízes da nossa terra.', ordem: 5 },
    ];
    for (const c of curiosidades) {
      await strapi.documents('api::curiosidade.curiosidade').create({ status: 'published', data: c });
    }
    strapi.log.info('[seed] Curiosidades de exemplo criadas.');
  }
}

// Preenche os novos blocos da História (marco Cavanis, pilares, missão) em
// bancos que já tinham um registro antigo (só os campos ainda vazios/curtos).
async function atualizarBlocosHistoria(strapi) {
  try {
    const atual = await strapi.documents('api::historia.historia').findFirst();
    if (!atual) return;
    if (atual.introTexto) return; // já migrado

    await strapi.documents('api::historia.historia').update({
      documentId: atual.documentId,
      status: 'published',
      data: DADOS_HISTORIA,
    });
    strapi.log.info('[migração] Blocos da História preenchidos com o conteúdo oficial.');
  } catch (e) {
    strapi.log.warn('[migração] Não foi possível atualizar os blocos da História: ' + e.message);
  }
}

// Preenche os novos blocos da biografia do Padre Ludovico em bancos que já
// tinham um registro antigo (só se ainda não migrado).
async function atualizarBlocosPadreLudovico(strapi) {
  try {
    const atual = await strapi.documents('api::padre-ludovico.padre-ludovico').findFirst();
    if (!atual) return;
    if (atual.desbravadorTexto) return; // já migrado

    await strapi.documents('api::padre-ludovico.padre-ludovico').update({
      documentId: atual.documentId,
      status: 'published',
      data: DADOS_PADRE_LUDOVICO,
    });
    strapi.log.info('[migração] Biografia do Padre Ludovico preenchida com o conteúdo oficial.');
  } catch (e) {
    strapi.log.warn('[migração] Não foi possível atualizar a biografia do Padre Ludovico: ' + e.message);
  }
}

// Pasta com as fotos/vídeos já otimizados (gerados por _tools/optimize-galeria.mjs),
// copiados para dentro do backend (não do frontend) para que o seed funcione
// também em produção — no Railway só a pasta backend/ é enviada ao servidor.
const FRONTEND_GALERIA_DIR = path.join(__dirname, '..', 'data', 'seed-media', 'galeria');

// Faz upload de um arquivo para a Media Library do Strapi e retorna a entrada criada.
async function uploadParaMediaLibrary(strapi, filePath, mimetype) {
  const stats = fs.statSync(filePath);
  const uploadService = strapi.plugin('upload').service('upload');
  const resultado = await uploadService.upload({
    data: {},
    files: {
      filepath: filePath,
      originalFilename: path.basename(filePath),
      mimetype,
      size: stats.size,
    },
  });
  return Array.isArray(resultado) ? resultado[0] : resultado;
}

// Popula a galeria da comunidade com as fotos/vídeos enviados pelo usuário
// (só roda uma vez, se a coleção estiver vazia).
async function seedGaleria(strapi) {
  try {
    const total = await strapi.documents('api::foto-galeria.foto-galeria').count();
    if (total > 0) return;
    if (!fs.existsSync(FRONTEND_GALERIA_DIR)) {
      strapi.log.warn('[seed] Pasta de mídia da galeria não encontrada — pulando.');
      return;
    }

    let ordem = 0;

    for (let i = 1; i <= 10; i++) {
      const id = String(i).padStart(2, '0');
      const arquivo = path.join(FRONTEND_GALERIA_DIR, `galeria-${id}.webp`);
      if (!fs.existsSync(arquivo)) continue;
      const media = await uploadParaMediaLibrary(strapi, arquivo, 'image/webp');
      await strapi.documents('api::foto-galeria.foto-galeria').create({
        status: 'published',
        data: { arquivo: media.id, ordem: ordem++, destaque: i === 1 },
      });
    }

    for (let i = 1; i <= 2; i++) {
      const id = String(i).padStart(2, '0');
      const video = path.join(FRONTEND_GALERIA_DIR, `video-${id}.mp4`);
      const poster = path.join(FRONTEND_GALERIA_DIR, `video-${id}-poster.webp`);
      if (!fs.existsSync(video)) continue;
      const videoMedia = await uploadParaMediaLibrary(strapi, video, 'video/mp4');
      let capaId;
      if (fs.existsSync(poster)) {
        const capaMedia = await uploadParaMediaLibrary(strapi, poster, 'image/webp');
        capaId = capaMedia.id;
      }
      await strapi.documents('api::foto-galeria.foto-galeria').create({
        status: 'published',
        data: { arquivo: videoMedia.id, capa: capaId, ordem: ordem++ },
      });
    }

    strapi.log.info('[seed] Galeria da comunidade criada com sucesso.');
  } catch (e) {
    strapi.log.warn('[seed] Falha ao popular a galeria: ' + e.message);
  }
}

// Cria a página de Carismáticos se ainda não existir.
async function seedCarismaticos(strapi) {
  try {
    const existente = await strapi.documents('api::carismaticos.carismaticos').findFirst();
    if (existente) return;
    await strapi.documents('api::carismaticos.carismaticos').create({
      status: 'published',
      data: {
        titulo: 'Renovação Carismática Católica',
        resumo: 'Um grupo de oração que vive a fé com alegria, louvor e os dons do Espírito Santo.',
        texto: 'A Renovação Carismática Católica (RCC) é um dos grupos de oração da nossa paróquia, aberto a todos que desejam viver a fé com mais intensidade através do louvor, da oração e da partilha da Palavra.\n\n(Texto de exemplo — a secretaria pode editar esta seção com as informações oficiais do grupo.)',
        diaEncontro: 'A definir',
        horario: 'A definir',
        local: 'Igreja Matriz Cristo Rei',
        contato: '',
      },
    });
    strapi.log.info('[seed] Página de Carismáticos criada.');
  } catch (e) {
    strapi.log.warn('[seed] Falha ao criar página de Carismáticos: ' + e.message);
  }
}

// Cria a página de Encomendar Missa se ainda não existir.
async function seedEncomendaMissa(strapi) {
  try {
    const existente = await strapi.documents('api::encomenda-missa.encomenda-missa').findFirst();
    if (existente) return;
    await strapi.documents('api::encomenda-missa.encomenda-missa').create({
      status: 'published',
      data: {
        titulo: 'Encomendar uma Missa',
        texto: 'Você pode encomendar uma missa em intenção de um ente querido, por uma graça alcançada ou por qualquer intenção especial.\n\nPreencha o formulário abaixo ou fale diretamente com a secretaria pelo WhatsApp — em breve entraremos em contato para confirmar a data e os detalhes.',
        whatsapp: '',
      },
    });
    strapi.log.info('[seed] Página de Encomendar Missa criada.');
  } catch (e) {
    strapi.log.warn('[seed] Falha ao criar página de Encomendar Missa: ' + e.message);
  }
}

// Garante que o canal do YouTube esteja preenchido na configuração (se vazio).
async function garantirCanalYoutube(strapi) {
  try {
    const config = await strapi.documents('api::config-home.config-home').findFirst();
    if (config && !config.youtubeCanalId) {
      await strapi.documents('api::config-home.config-home').update({
        documentId: config.documentId,
        status: 'published',
        data: { youtubeCanalId: YOUTUBE_CANAL_PADRAO },
      });
      strapi.log.info('[config] Canal do YouTube preenchido automaticamente.');
    }
  } catch (e) {
    strapi.log.warn('[config] Não foi possível definir o canal do YouTube: ' + e.message);
  }
}

module.exports = {
  register(/* { strapi } */) {},

  async bootstrap({ strapi }) {
    await grantPublicRead(strapi);
    await grantPublicCreate(strapi);
    await seedExampleData(strapi);
    await seedOracoesCuriosidades(strapi);
    await garantirCanalYoutube(strapi);
    await atualizarBlocosHistoria(strapi);
    await atualizarBlocosPadreLudovico(strapi);
    await seedGaleria(strapi);
    await seedCarismaticos(strapi);
    await seedEncomendaMissa(strapi);
  },
};

const pt = {
  lang: 'pt-BR',
  path: '/',
  otherLang: { label: 'EN', name: 'EN, English version', lang: 'en', path: '/en/' },
  cv: { label: 'Baixar currículo (PDF)', href: '/CV_Pedro_Louro_Fernandes.pdf' },
  otherCv: { label: 'Currículo em inglês (PDF)', href: '/CV_Pedro_Louro_Fernandes_EN.pdf' },
  ogImage: '/og-pt.png',
  title: 'Pedro Louro Fernandes, desenvolvedor full-stack',
  description:
    'Desenvolvedor full-stack e estudante de Ciências de Computação na USP. Fundador do InPlay, SaaS de beisebol com mais de 20 times pagantes.',
  skip: 'Pular para o conteúdo',
  navLabel: 'Seções',
  home: 'Início',
  nav: [
    { label: 'Projetos', href: '/#projetos' },
    { label: 'Experiência', href: '/#experiencia' },
    { label: 'Sobre', href: '/#sobre' },
    { label: 'Contato', href: '/#contato' },
  ],

  hero: {
    role: 'Desenvolvedor full-stack e estudante de Ciências de Computação na USP',
    intro:
      'Desenvolvi de forma independente o InPlay, um app de beisebol com mais de 20 times pagantes. Antes, liderei o software de locomoção de robôs assistivos autônomos na USP.',
    projects: 'Ver projetos',
    email: 'E-mail',
  },

  board: {
    caption: 'Como o InPlay registra um jogo sem internet',
    note: 'Simulação simplificada. Ligue o sinal para sincronizar.',
    device: 'Celular',
    server: 'Servidor',
    total: 'Jogadas',
    record: 'Registrar jogada',
    signal: 'Sinal no campo',
    reset: 'Limpar',
    status: {
      empty: 'Placar limpo. Registre a primeira jogada.',
      pending: 'Jogadas guardadas no celular, à espera de sinal: {n}',
      synced: 'Tudo sincronizado entre celular e servidor.',
      offline: 'Sem sinal. Você pode continuar registrando.',
    },
    // Scorebook notation, with the name read by screen readers.
    plays: [
      ['1B', 'rebatida simples'],
      ['K', 'strikeout'],
      ['6-3', 'eliminação na primeira base'],
      ['BB', 'base por bolas'],
      ['2B', 'rebatida dupla'],
      ['F8', 'bola aérea eliminada'],
      ['HR', 'home run'],
      ['K', 'strikeout'],
      ['4-3', 'eliminação na primeira base'],
    ],
  },

  projects: {
    id: 'projetos',
    heading: 'Projetos',
    toolsLabel: 'Tecnologias',
    // The side line in the projects section, in page order: InPlay, CacoAI, robot, smaller projects.
    rail: [
      { id: 'inplay', label: 'InPlay' },
      { id: 'cacoai', label: 'CacoAI' },
      { id: 'robo', label: 'Robô' },
      { id: 'outros', label: 'Outros' },
    ],

    inplay: {
      name: 'InPlay Baseball Analytics',
      role: 'Fundador e único desenvolvedor',
      summary:
        'SaaS para clubes de beisebol registrarem jogos ao vivo e acompanharem a temporada, na web e no Android.',
      result: 'Mais de 20 times pagantes e parceria com a Liga Paulista de Beisebol.',
      imageGame: 'Tela de registro do InPlay: campo com as posições e botões para cada tipo de lance',
      caption: 'Tela da demonstração pública do InPlay, com times e atletas fictícios.',
      did: 'Desenvolvi o app, o servidor, a sincronização offline, as regras do jogo e a cobrança pelo Mercado Pago, e cuido de tudo em produção.',
      tools: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'IndexedDB', 'Capacitor', 'Vitest', 'Playwright', 'GitHub Actions', 'Claude Code'],
      caseLink: 'Como o InPlay funciona por dentro',
      links: [{ label: 'Abrir o InPlay', href: 'https://inplaybaseball.vercel.app' }],
    },

    caco: {
      name: 'CacoAI',
      role: 'Projeto individual',
      summary: 'Assistente financeiro no Telegram que entende “gastei 30 no almoço” e registra o gasto na categoria certa.',
      chat: {
        heading: 'Escolha uma mensagem',
        read: 'O que o bot entendeu',
        botName: 'CacoAI',
        // Replies copied from the repo's tests (tests/golden); the wrong reading comes from the evaluation report.
        examples: [
          {
            words: [['paguei', 'gasto'], ['120', 'R$\u00a0120,00'], ['de', ''], ['luz', 'moradia'], ['ontem', 'data de ontem']],
            reply: ['✅ Gasto registrado! 💸', '📝 Luz — R$\u00a0120,00 (moradia)', '↩️ Algo errado? Diga desfazer.'],
            note: 'A leitura é clara, então ele registra na hora.',
            wrong: false,
          },
          {
            words: [['comprei', 'gasto'], ['2', ''], ['camisas', 'título'], ['por', ''], ['80', 'R$\u00a080,00']],
            reply: ['Antes de executar, confirma esta operação:', '• Valor: R$\u00a080,00', '• Título: camisas', 'Responda com sim para confirmar ou cancelar para não executar.'],
            note: 'Há dois números na frase, então ele pergunta antes de salvar.',
            wrong: false,
          },
          {
            words: [['gastei', 'gasto'], ['16', 'R$\u00a016,00'], ['no almoço e', ''], ['recebi', 'entrada'], ['20', 'R$\u00a020,00'], ['de pix', '']],
            reply: ['Percebi mais de um comando na mesma mensagem. 👀', 'Pra evitar erro, manda um comando por vez.'],
            note: 'São duas operações em uma frase só.',
            wrong: false,
          },
          {
            words: [['meu irmão', ''], ['ganhou', 'entrada'], ['5000', 'R$\u00a05.000,00'], ['num sorteio', 'salário']],
            reply: [],
            note: 'Leitura errada. O dinheiro é do irmão, e o modelo tratou como se fosse do usuário. É um dos dois erros que ele cometeu na avaliação.',
            wrong: true,
          },
        ],
      },
      bars: {
        caption: 'Acerto em 98 frases que rotulei',
        rows: [
          ['Só regras', 80, '80%', 'sem custo, menos de 1\u00a0ms'],
          ['gpt-oss-20b', 88, '88%', 'US$\u00a00,08 por mil mensagens, 528\u00a0ms'],
          ['gpt-oss-120b', 98, '98%', 'US$\u00a00,17 por mil mensagens, 678\u00a0ms'],
        ] as [string, number, string, string][],
      },
      barsNote: 'Ajustei o prompt olhando os erros nessas 98 frases. Em 20 frases novas, o gpt-oss-120b acertou 80%.',
      tools: ['Python', 'FastAPI', 'SQLite', 'LLMs via Groq', 'Telegram Bot API', 'pytest'],
      caseLink: 'Como o CacoAI lê uma mensagem',
      links: [{ label: 'Código no GitHub', href: 'https://github.com/Peloro/CacoAI' }],
    },

    robot: {
      name: 'Robô com visão e voz',
      role: 'Firmware, em uma equipe de cinco pessoas',
      summary:
        'Robô sobre rodas que atende a comandos de voz e procura objetos com a câmera. Foi apresentado no SIICUSP 2023, simpósio de pesquisa da USP.',
      sensor: {
        intro: 'Escrevi o firmware em C++. O freio fica nele, então o robô para sem esperar o computador.',
        label: 'Distância do obstáculo',
        drawing: 'Desenho do robô de frente para um obstáculo',
        limit: '30\u00a0cm',
        moving: 'Motores ligados',
        stopped: 'Motores parados, LED aceso',
      },
      image: 'Robô montado sobre rodas, com sensor ultrassônico, protoboard e suporte para celular',
      tools: ['C++', 'ESP-32', 'HTTP por Wi-Fi', 'YOLOv8 na visão'],
      links: [
        { label: 'Código no GitHub', href: 'https://github.com/EnzoTM/R2_D2' },
        { label: 'Vídeo do robô', href: 'https://youtu.be/CpQgbSK8gVE' },
        { label: 'Certificado', href: 'https://drive.google.com/file/d/1yw5TbL3bTsvKT0r6YJKZV02f3wh_FrvR/view' },
      ],
    },

    moreHeading: 'Projetos paralelos',
    overtone: {
      name: 'Overtone',
      role: 'Projeto individual',
      text: 'Mixer para Windows que fica sempre na tela e controla o volume de cada aplicativo.',
      image: 'Janela do Overtone com o volume do sistema e controles separados para Spotify, Discord e Google Chrome',
      tools: ['Python', 'PyQt5', 'Windows Core Audio'],
      link: { label: 'Código do Overtone', href: 'https://github.com/Peloro/overtone-volume-overlay' },
    },
    pets: {
      name: 'Reconhecimento de pets por imagem',
      role: 'Trabalho individual de Processamento de Imagens',
      text: 'Dada uma foto, o programa procura outras do mesmo animal. Comparei seis descritores: o melhor acerta cerca de dez vezes mais que o acaso, e a cor ajudou mais do que a forma.',
      image: 'Foto de busca de um cachorro preto, seguida das cinco fotos mais parecidas. As três primeiras são do mesmo cachorro.',
      hits: ['Busca', 'Certo', 'Certo', 'Certo', 'Errado', 'Errado'],
      bars: {
        caption: 'Acerto ao identificar 38 pets',
        rows: [['Melhor método', 28, '28%', ''], ['Acaso', 2.6, '2,6%', '']] as [string, number, string, string][],
      },
      tools: ['Python', 'OpenCV', 'scikit-learn', 'Pandas'],
      link: { label: 'Código e relatório', href: 'https://github.com/Peloro/T03-Classificador_Pets' },
    },
  },

  experience: {
    id: 'experiencia',
    heading: 'Experiência e formação',
    years: [2023, 2024, 2025, 2026, 2027],
    lanes: [
      {
        place: 'InPlay Baseball Analytics',
        role: 'Fundador e desenvolvedor full-stack, 2026 até hoje',
        text: 'SaaS em produção, com mais de 20 times pagantes e parceria com a Liga Paulista de Beisebol.',
        bars: [{ from: 2026, to: 2027, label: 'Fundador', planned: false }],
      },
      {
        place: 'Warthog Robotics, USP',
        role: 'Developer em 2023, promovido a Lead Developer em 2024, até 2025',
        text: 'Locomoção de robôs assistivos com ROS: navegação, desvio de obstáculos e controle de movimento.',
        bars: [
          { from: 2023, to: 2024.5, label: 'Developer', planned: false },
          { from: 2024.5, to: 2026, label: 'Lead', planned: false },
        ],
      },
      {
        place: 'Universidade de São Paulo, ICMC',
        role: 'Bacharelado em Ciências de Computação, 2023 a 2027',
        text: 'Nas disciplinas, fiz o reconhecimento de pets e um cenário 3D em OpenGL com iluminação de Phong.',
        bars: [
          { from: 2023, to: 2027, label: 'Graduação', planned: false },
          { from: 2027, to: 2028, label: 'Previsto', planned: true },
        ],
      },
    ],
  },

  about: {
    id: 'sobre',
    heading: 'Sobre mim',
    photo: 'Pedro Louro Fernandes',
    paragraphs: [
      'Ingressei na USP em 2023 e logo no primeiro ano fui parar na robótica. Três anos depois, fundei o InPlay e troquei os robôs pelo beisebol.',
      'O que mais me prende é pegar um assunto cheio de regras e transformar em um sistema confiável. Quando não estou programando, geralmente estou jogando um FPS ou algum jogo singleplayer.',
    ],
  },

  skills: {
    heading: 'Competências',
    intro: 'Escolha um projeto para ver o que usei nele.',
    also: 'Também conheço',
    projects: { inplay: 'InPlay', caco: 'CacoAI', robot: 'Robô do SIICUSP', warthog: 'Warthog Robotics', overtone: 'Overtone', pets: 'Pets' },
    groups: [
      {
        name: 'Linguagens',
        items: [['TypeScript', 'inplay'], ['JavaScript', 'inplay'], ['Python', 'caco warthog overtone pets'], ['C++', 'robot warthog'], ['SQL', 'caco']],
      },
      {
        name: 'Web e mobile',
        items: [['React', 'inplay'], ['Node.js', 'inplay'], ['Express', 'inplay'], ['Capacitor', 'inplay'], ['HTML5 e CSS3', 'inplay'], ['FastAPI', 'caco']],
      },
      {
        name: 'Dados e IA',
        items: [['MongoDB', 'inplay'], ['IndexedDB', 'inplay'], ['LLMs', 'caco'], ['OpenCV', 'pets'], ['NumPy', 'pets'], ['Pandas', 'pets'], ['TensorFlow', 'robot']],
      },
      {
        name: 'Testes e infraestrutura',
        items: [['Vitest', 'inplay'], ['Playwright', 'inplay'], ['GitHub Actions', 'inplay'], ['Sentry', 'inplay'], ['pytest', 'caco']],
      },
      {
        name: 'Ferramentas de desenvolvimento',
        items: [['Claude Code', 'inplay'], ['Subagentes', 'inplay'], ['Hooks', 'inplay'], ['Git', 'inplay caco robot warthog overtone pets']],
      },
      { name: 'Robótica', items: [['ROS', 'warthog'], ['ESP-32', 'robot']] },
    ] as { name: string; items: [string, string][] }[],
    alsoItems: 'C, Java, PyTorch, Docker e Linux',
    languagesLabel: 'Idiomas:',
    languages: 'inglês avançado, com certificado Cambridge B2, e português nativo',
  },

  contact: {
    id: 'contato',
    heading: 'Contato',
    text: 'Se quiser falar sobre uma vaga ou um projeto, me mande um e-mail.',
  },
};

export type Content = typeof pt;
export default pt;

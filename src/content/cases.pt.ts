const cases = {
  back: 'Todos os projetos',
  next: 'Próximo projeto',
  toolsLabel: 'Tecnologias',

  inplay: {
    path: '/projetos/inplay/',
    otherPath: '/en/projects/inplay/',
    ogImage: '/og-inplay-pt.png',
    title: 'InPlay Baseball Analytics, por Pedro Louro Fernandes',
    description:
      'Como desenvolvi sozinho o InPlay, SaaS de beisebol que funciona sem internet, recalcula o jogo quando um lance é corrigido e tem mais de 20 times pagantes.',
    name: 'InPlay Baseball Analytics',
    summary: 'Um app para times de beisebol anotarem o jogo ao vivo, acompanharem as estatísticas e organizarem a temporada.',
    facts: [
      ['Meu papel', 'Fundador e único desenvolvedor'],
      ['Período', '2026 até hoje'],
      ['Plataformas', 'Web e Android, em três idiomas'],
      ['Uso', 'Mais de 20 times pagantes e parceria com a Liga Paulista de Beisebol'],
    ],
    links: [
      { label: 'Abrir o InPlay', href: 'https://inplaybaseball.vercel.app' },
      { label: 'Versões para Android no GitHub', href: 'https://github.com/Peloro/InPlay-releases' },
    ],
    images: {
      game: 'Tela de registro do InPlay: campo com as posições e botões para cada tipo de lance',
      stats: 'Painel com mapa de rebatidas, médias do atleta, últimos dez jogos e placar por entrada',
      training: 'Prancheta de treino com uma jogada desenhada no campo em quatro etapas',
      live: 'Página pública no celular com o placar de 3 a 2 e a lista de lances',
      caption: 'Telas da demonstração pública do InPlay, com times e atletas fictícios.',
      pairCaption: 'A prancheta de treino e o placar público que a família abre no celular.',
    },
    product: {
      heading: 'O que o app faz',
      paragraphs: [
        'Quem anota um jogo de beisebol fica no banco de reservas, com o celular na mão e muitas vezes sem sinal. E uma única jogada pode mexer nas bases, no placar e nas estatísticas de vários atletas.',
      ],
      items: [
        ['Jogo ao vivo', 'Jogadas comuns em um ou dois toques.'],
        ['Estatísticas', 'Média, OBP, OPS, ERA e WHIP, com gráficos.'],
        ['Torneios e agenda', 'Chaves, grupos, treinos e convocações.'],
        ['Página pública', 'Placar lance a lance, sem criar conta.'],
        ['Relatórios', 'Súmula em PDF, imagem do jogo e planilha.'],
        ['Contas e pagamento', 'Quatro planos pelo Mercado Pago, convites e verificação em duas etapas.'],
      ],
    },
    offline: {
      heading: 'Dois celulares, um jogo',
      paragraphs: [
        'Sem internet, cada celular guarda as próprias jogadas. Envie as de um, depois as do outro, e tente enviar de novo.',
      ],
      demo: {
        phone: 'Celular',
        server: 'Servidor',
        record: 'Registrar',
        send: 'Enviar',
        reset: 'Recomeçar',
        note: 'Simulação simplificada da sincronização do InPlay.',
        status: {
          start: 'Em amarelo, o que ainda não chegou ao servidor.',
          sent: 'O servidor recebeu {n} e juntou tudo na ordem do jogo.',
          repeated: 'O servidor já tinha essas jogadas. Nada foi duplicado.',
          recorded: 'Jogada guardada no celular {n}.',
        },
      },
    },
    rules: {
      heading: 'Corrigir um lance antigo',
      paragraphs: ['O InPlay guarda as jogadas e refaz o jogo a partir delas. Troque o resultado de um lance e veja o que muda nos seguintes.'],
      demo: {
        caption: 'Meia entrada com cinco lances',
        note: 'Versão simplificada. As regras do app cobrem muito mais situações.',
        play: 'Lance',
        result: 'Resultado',
        outs: 'Outs',
        runs: 'Corridas',
        options: { single: 'Simples', double: 'Dupla', homer: 'Home run', walk: 'Base por bolas', out: 'Out' },
      },
    },
    setup: {
      heading: 'Como uso o Claude Code',
      paragraphs: ['O agente principal delega tarefas a três subagentes, cada um com uma função e um modelo. Os hooks são scripts que rodam sozinhos e cobram as regras do projeto.'],
      groups: [
        {
          name: 'Subagentes',
          items: [
            ['Explorador, no Haiku', 'Localiza código no repositório. Só lê.'],
            ['Executor, no Sonnet', 'Aplica edições já decididas. Se algo ficar ambíguo, para e pergunta.'],
            ['Verificador, no Haiku', 'Roda tipos, lint e testes. Relata as falhas, sem corrigir.'],
          ],
        },
        {
          name: 'Hooks',
          items: [
            ['Documentação', 'Quando o código muda, aponta os trechos dos docs que falam dele.'],
            ['Traduções', 'Acusa textos que faltam em português, inglês ou espanhol.'],
            ['Verificação', 'Impede o agente principal de rodar os testes e manda delegar ao verificador.'],
          ],
        },
      ],
    },
    quality: {
      heading: 'Do código ao celular',
      steps: [
        ['Código', 'Uso o Claude Code, com três subagentes.'],
        ['Hooks', 'Conferem a documentação e as traduções.'],
        ['Testes', 'Quase 5 mil, com Vitest e Playwright.'],
        ['CI', 'Roda no GitHub Actions.'],
        ['APK', 'Só é gerado se o CI passar.'],
        ['Sentry', 'Avisa quando algo falha em produção.'],
      ],
      releases: {
        caption: '11 versões para Android em onze semanas',
        week: 'Semana de',
        // Publication dates from the InPlay-releases repository, grouped by week (Monday).
        weeks: [
          ['28/09', '1.0.0 1.0.1 1.0.2'], ['05/10', '1.0.3'], ['12/10', ''], ['19/10', ''], ['26/10', ''], ['02/11', ''],
          ['09/11', '1.0.4'], ['16/11', ''], ['23/11', '1.0.5 1.0.6'], ['30/11', '1.0.7 1.0.8 1.1.0'], ['07/12', '1.1.1'],
        ],
        none: 'nenhuma versão',
      },
    },
    tools: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'IndexedDB', 'Capacitor', 'Firebase', 'Mercado Pago', 'Vitest', 'Playwright', 'GitHub Actions', 'Sentry', 'Claude Code'],
  },

  caco: {
    path: '/projetos/cacoai/',
    otherPath: '/en/projects/cacoai/',
    ogImage: '/og-cacoai-pt.png',
    title: 'CacoAI, por Pedro Louro Fernandes',
    description:
      'Como fiz um assistente financeiro no Telegram que entende português informal, confere a resposta da IA e foi avaliado com frases rotuladas.',
    name: 'CacoAI',
    summary: 'Um assistente no Telegram que registra gastos, ganhos e dívidas a partir de mensagens comuns.',
    facts: [
      ['Meu papel', 'Projeto individual'],
      ['Período', 'Fevereiro a outubro de 2026'],
      ['Plataforma', 'Telegram'],
      ['Situação', 'Primeira versão funcional, com código público'],
    ],
    links: [
      { label: 'Código no GitHub', href: 'https://github.com/Peloro/CacoAI' },
      { label: 'Relatório da avaliação', href: 'https://github.com/Peloro/CacoAI/blob/HEAD/tests/eval/relatorios/2026-10-29_1358.md' },
    ],
    reading: {
      heading: 'Como ele lê cada frase',
      paragraphs: [
        'A ideia é escrever “gastei 30 no almoço” e pronto. Só que cada pessoa escreve de um jeito, e um valor errado estraga o controle do mês.',
      ],
    },
    flow: {
      heading: 'O caminho da mensagem',
      steps: [
        ['Mensagem', 'Com até duas palavras, como “saldo”, vai direto para as regras.'],
        ['Modelo', 'Devolve em JSON a intenção e os dados.'],
        ['Conferência', 'Valor ou nome que não está na frase é descartado.'],
        ['Resposta', 'Registra, com cinco minutos para desfazer, ou pergunta antes.'],
      ],
      after: 'Se a IA sair do ar, as regras assumem.',
    },
    evaluation: {
      heading: 'O que os testes mostraram',
      fresh: {
        caption: 'Acerto em 20 frases novas',
        rows: [
          ['Só regras', 75, '75%', ''],
          ['Prompt antigo', 70, '70%', 'gpt-oss-120b'],
          ['Prompt novo', 80, '80%', 'gpt-oss-120b'],
        ] as [string, number, string, string][],
      },
      after: 'Ajustei o prompt olhando os erros das 98 frases, então testei também com frases que ele nunca tinha visto. O ganho continua, mas o acerto cai, e o conjunto novo é pequeno.',
    },
    history: {
      heading: 'O que mudou no caminho',
      items: [
        ['Fevereiro de 2026', 'WhatsApp, com a API do Gemini.'],
        ['Março de 2026', 'Telegram, porque a API oficial do WhatsApp ficava cara. Entrou a Groq.'],
        ['Outubro de 2026', 'Modelos gpt-oss, avaliação com frases rotuladas e conferência das respostas.'],
      ],
    },
    tools: ['Python', 'FastAPI', 'SQLite', 'Groq', 'Telegram Bot API', 'pytest'],
  },
};

export type Cases = typeof cases;
export default cases;

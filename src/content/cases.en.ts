import type { Cases } from './cases.pt';

const cases: Cases = {
  back: 'All projects',
  next: 'Next project',
  toolsLabel: 'Technologies',

  inplay: {
    path: '/en/projects/inplay/',
    otherPath: '/projetos/inplay/',
    ogImage: '/og-inplay-en.png',
    title: 'InPlay Baseball Analytics, by Pedro Louro Fernandes',
    description:
      'How I built InPlay on my own: a baseball SaaS that works offline, recalculates the game when a play is corrected and has more than 20 paying teams.',
    name: 'InPlay Baseball Analytics',
    summary: 'An app for baseball teams to score games live, follow their stats and organize the season.',
    facts: [
      ['My role', 'Founder and only developer'],
      ['Period', '2026 to present'],
      ['Platforms', 'Web and Android, in three languages'],
      ['Usage', 'More than 20 paying teams and a partnership with Liga Paulista de Beisebol, a São Paulo league'],
    ],
    links: [
      { label: 'Open InPlay', href: 'https://inplaybaseball.vercel.app' },
      { label: 'Android releases on GitHub', href: 'https://github.com/Peloro/InPlay-releases' },
    ],
    images: {
      game: 'InPlay scoring screen: a field with positions and a button for each type of play',
      stats: 'Dashboard with a spray chart, player averages, the last ten games and a line score',
      training: 'Practice board with a play drawn on the field in four steps',
      live: 'Public page on a phone showing a 3 to 2 score and the list of plays',
      caption: 'Screens from InPlay’s public demo, with fictional teams and players.',
      pairCaption: 'The practice board and the public score that families open on their phones.',
    },
    product: {
      heading: 'What the app does',
      paragraphs: [
        'The person scoring a baseball game sits in the dugout, phone in hand and often with no signal. And a single play can affect the bases, the score and the stats of several players.',
      ],
      items: [
        ['Live games', 'Common plays in one or two taps.'],
        ['Stats', 'Average, OBP, OPS, ERA and WHIP, with charts.'],
        ['Tournaments and schedule', 'Brackets, groups, practices and call-ups.'],
        ['Public page', 'Play-by-play score, no account needed.'],
        ['Reports', 'Scoresheet in PDF, game image and spreadsheet.'],
        ['Accounts and payments', 'Four plans through Mercado Pago, invitations and two-step verification.'],
      ],
    },
    offline: {
      heading: 'Two phones, one game',
      paragraphs: [
        'With no internet, each phone keeps its own plays. Send the plays from one, then the other, and try sending again.',
      ],
      demo: {
        phone: 'Phone',
        server: 'Server',
        record: 'Record',
        send: 'Send',
        reset: 'Start over',
        note: 'Simplified simulation of InPlay’s sync.',
        status: {
          start: 'Yellow marks what has not reached the server yet.',
          sent: 'The server received {n} and put everything in game order.',
          repeated: 'The server already had these plays. Nothing was duplicated.',
          recorded: 'Play saved on phone {n}.',
        },
      },
    },
    rules: {
      heading: 'Correcting an earlier play',
      paragraphs: ['InPlay stores the plays and rebuilds the game from them. Change the result of a play and see what happens to the next ones.'],
      demo: {
        caption: 'Half an inning with five plays',
        note: 'Simplified version. The app’s rules cover many more situations.',
        play: 'Play',
        result: 'Result',
        outs: 'Outs',
        runs: 'Runs',
        options: { single: 'Single', double: 'Double', homer: 'Home run', walk: 'Walk', out: 'Out' },
      },
    },
    setup: {
      heading: 'How I use Claude Code',
      paragraphs: ['The main agent delegates tasks to three subagents, each with its own job and model. Hooks are scripts that run on their own and enforce the project’s rules.'],
      groups: [
        {
          name: 'Subagents',
          items: [
            ['Explorer, on Haiku', 'Finds code in the repository. Read-only.'],
            ['Executor, on Sonnet', 'Applies edits already decided. If something is ambiguous, it stops and asks.'],
            ['Verifier, on Haiku', 'Runs types, lint and tests. Reports failures without fixing them.'],
          ],
        },
        {
          name: 'Hooks',
          items: [
            ['Docs', 'When code changes, points to the parts of the docs that describe it.'],
            ['Translations', 'Flags text missing in Portuguese, English or Spanish.'],
            ['Checks', 'Stops the main agent from running the tests and has it delegate to the verifier.'],
          ],
        },
      ],
    },
    quality: {
      heading: 'From code to phone',
      steps: [
        ['Code', 'I use Claude Code, with three subagents.'],
        ['Hooks', 'Check the docs and the translations.'],
        ['Tests', 'Nearly 5,000, with Vitest and Playwright.'],
        ['CI', 'Runs on GitHub Actions.'],
        ['APK', 'Only built if CI passes.'],
        ['Sentry', 'Tells me when something fails in production.'],
      ],
      releases: {
        caption: '11 Android releases in eleven weeks',
        week: 'Week of',
        weeks: [
          ['Sep 28', '1.0.0 1.0.1 1.0.2'], ['Oct 5', '1.0.3'], ['Oct 12', ''], ['Oct 19', ''], ['Oct 26', ''], ['Nov 2', ''],
          ['Nov 9', '1.0.4'], ['Nov 16', ''], ['Nov 23', '1.0.5 1.0.6'], ['Nov 30', '1.0.7 1.0.8 1.1.0'], ['Dec 7', '1.1.1'],
        ],
        none: 'no release',
      },
    },
    tools: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'IndexedDB', 'Capacitor', 'Firebase', 'Mercado Pago', 'Vitest', 'Playwright', 'GitHub Actions', 'Sentry', 'Claude Code'],
  },

  caco: {
    path: '/en/projects/cacoai/',
    otherPath: '/projetos/cacoai/',
    ogImage: '/og-cacoai-en.png',
    title: 'CacoAI, by Pedro Louro Fernandes',
    description:
      'How I made a finance assistant on Telegram that understands informal Portuguese, checks the AI’s answers and was evaluated with labelled sentences.',
    name: 'CacoAI',
    summary: 'An assistant on Telegram that records expenses, income and debts from ordinary messages.',
    facts: [
      ['My role', 'Individual project'],
      ['Period', 'February to October 2026'],
      ['Platform', 'Telegram'],
      ['Status', 'First working version, with public code'],
    ],
    links: [
      { label: 'Code on GitHub', href: 'https://github.com/Peloro/CacoAI' },
      { label: 'Evaluation report (in Portuguese)', href: 'https://github.com/Peloro/CacoAI/blob/HEAD/tests/eval/relatorios/2026-10-29_1358.md' },
    ],
    reading: {
      heading: 'How it reads each sentence',
      paragraphs: [
        'The idea is to write “spent 30 on lunch” and be done. But everyone writes differently, and one wrong amount ruins the month’s records.',
      ],
    },
    flow: {
      heading: 'What happens to a message',
      steps: [
        ['Message', 'Up to two words, like “balance”, goes straight to the rules.'],
        ['Model', 'Returns the intent and the details as JSON.'],
        ['Check', 'An amount or name that is not in the sentence is discarded.'],
        ['Reply', 'Records it, with five minutes to undo, or asks first.'],
      ],
      after: 'If the AI goes down, the rules take over.',
    },
    evaluation: {
      heading: 'What the tests showed',
      fresh: {
        caption: 'Accuracy on 20 new sentences',
        rows: [
          ['Rules only', 75, '75%', ''],
          ['Old prompt', 70, '70%', 'gpt-oss-120b'],
          ['New prompt', 80, '80%', 'gpt-oss-120b'],
        ],
      },
      after: 'I tuned the prompt by looking at its mistakes on the 98 sentences, so I also tested it on sentences it had never seen. The gain holds, but accuracy drops, and the new set is small.',
    },
    history: {
      heading: 'What changed along the way',
      items: [
        ['February 2026', 'WhatsApp, with the Gemini API.'],
        ['March 2026', 'Telegram, because the official WhatsApp API was expensive. Groq came in.'],
        ['October 2026', 'gpt-oss models, evaluation with labelled sentences and answer checking.'],
      ],
    },
    tools: ['Python', 'FastAPI', 'SQLite', 'Groq', 'Telegram Bot API', 'pytest'],
  },
};

export default cases;

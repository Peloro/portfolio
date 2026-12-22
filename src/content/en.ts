import type { Content } from './pt';

const en: Content = {
  lang: 'en',
  path: '/en/',
  otherLang: { label: 'PT', name: 'PT, versão em português', lang: 'pt-BR', path: '/' },
  cv: { label: 'Download résumé (PDF)', href: '/CV_Pedro_Louro_Fernandes_EN.pdf' },
  otherCv: { label: 'Résumé in Portuguese (PDF)', href: '/CV_Pedro_Louro_Fernandes.pdf' },
  ogImage: '/og-en.png',
  title: 'Pedro Louro Fernandes, full-stack developer',
  description:
    'Full-stack developer and Computer Science student at the University of São Paulo. Founder of InPlay, a baseball SaaS with more than 20 paying teams.',
  skip: 'Skip to content',
  navLabel: 'Sections',
  home: 'Home',
  nav: [
    { label: 'Projects', href: '/en/#projects' },
    { label: 'Experience', href: '/en/#experience' },
    { label: 'About', href: '/en/#about' },
    { label: 'Contact', href: '/en/#contact' },
  ],

  hero: {
    role: 'Full-stack developer and Computer Science student at the University of São Paulo',
    intro:
      'I independently developed InPlay, a baseball app with more than 20 paying teams. Before that, I led the locomotion software for autonomous assistive robots at USP.',
    projects: 'See projects',
    email: 'Email',
  },

  board: {
    caption: 'How InPlay scores a game without internet',
    note: 'Simplified simulation. Turn the signal on to sync.',
    device: 'Phone',
    server: 'Server',
    total: 'Plays',
    record: 'Record a play',
    signal: 'Signal at the field',
    reset: 'Clear',
    status: {
      empty: 'The board is clear. Record the first play.',
      pending: 'Plays saved on the phone, waiting for signal: {n}',
      synced: 'Phone and server are in sync.',
      offline: 'No signal. You can keep recording.',
    },
    plays: [
      ['1B', 'single'],
      ['K', 'strikeout'],
      ['6-3', 'groundout to first base'],
      ['BB', 'walk'],
      ['2B', 'double'],
      ['F8', 'flyout'],
      ['HR', 'home run'],
      ['K', 'strikeout'],
      ['4-3', 'groundout to first base'],
    ],
  },

  projects: {
    id: 'projects',
    heading: 'Projects',
    toolsLabel: 'Technologies',
    rail: [
      { id: 'inplay', label: 'InPlay' },
      { id: 'cacoai', label: 'CacoAI' },
      { id: 'robot', label: 'Robot' },
      { id: 'more', label: 'More' },
    ],

    inplay: {
      name: 'InPlay Baseball Analytics',
      role: 'Founder and only developer',
      summary: 'A SaaS for baseball clubs to score live games and follow their season, on the web and on Android.',
      result: 'More than 20 paying teams and a partnership with Liga Paulista de Beisebol, a São Paulo league.',
      imageGame: 'InPlay scoring screen: a field with positions and a button for each type of play',
      caption: 'Screen from InPlay’s public demo, with fictional teams and players.',
      did: 'I developed the app, the server, the offline sync, the rules engine and the billing through Mercado Pago, and I keep it all running in production.',
      tools: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'IndexedDB', 'Capacitor', 'Vitest', 'Playwright', 'GitHub Actions', 'Claude Code'],
      caseLink: 'How InPlay works inside',
      links: [{ label: 'Open InPlay', href: 'https://inplaybaseball.vercel.app' }],
    },

    caco: {
      name: 'CacoAI',
      role: 'Individual project',
      summary: 'A finance assistant on Telegram that understands “spent 30 on lunch” and files the expense under the right category.',
      chat: {
        heading: 'Pick a message (translated from Portuguese)',
        read: 'What the bot understood',
        botName: 'CacoAI',
        examples: [
          {
            words: [['paid', 'expense'], ['120', 'R$120.00'], ['for', ''], ['electricity', 'housing'], ['yesterday', 'yesterday’s date']],
            reply: ['✅ Expense recorded! 💸', '📝 Electricity — R$120.00 (housing)', '↩️ Something wrong? Say undo.'],
            note: 'The reading is clear, so it records the entry right away.',
            wrong: false,
          },
          {
            words: [['bought', 'expense'], ['2', ''], ['shirts', 'title'], ['for', ''], ['80', 'R$80.00']],
            reply: ['Before I do this, please confirm the operation:', '• Amount: R$80.00', '• Title: shirts', 'Reply yes to confirm or cancel to stop.'],
            note: 'There are two numbers in the sentence, so it asks before saving.',
            wrong: false,
          },
          {
            words: [['spent', 'expense'], ['16', 'R$16.00'], ['on lunch and', ''], ['received', 'income'], ['20', 'R$20.00'], ['by pix', '']],
            reply: ['I noticed more than one command in the same message. 👀', 'To avoid mistakes, send one command at a time.'],
            note: 'Two operations in a single sentence.',
            wrong: false,
          },
          {
            words: [['my brother', ''], ['won', 'income'], ['5000', 'R$5,000.00'], ['in a raffle', 'salary']],
            reply: [],
            note: 'Wrong reading. The money is the brother’s, and the model treated it as the user’s. It is one of the two mistakes it made in the evaluation.',
            wrong: true,
          },
        ],
      },
      bars: {
        caption: 'Accuracy on 98 sentences I labelled',
        rows: [
          ['Rules only', 80, '80%', 'no cost, under 1\u00a0ms'],
          ['gpt-oss-20b', 88, '88%', 'US$0.08 per thousand messages, 528\u00a0ms'],
          ['gpt-oss-120b', 98, '98%', 'US$0.17 per thousand messages, 678\u00a0ms'],
        ],
      },
      barsNote: 'I tuned the prompt by looking at its mistakes on these 98 sentences. On 20 new ones, gpt-oss-120b got 80% right.',
      tools: ['Python', 'FastAPI', 'SQLite', 'LLMs via Groq', 'Telegram Bot API', 'pytest'],
      caseLink: 'How CacoAI reads a message',
      links: [{ label: 'Code on GitHub', href: 'https://github.com/Peloro/CacoAI' }],
    },

    robot: {
      name: 'Robot with vision and speech',
      role: 'Firmware, in a team of five',
      summary:
        'A wheeled robot that takes voice commands and looks for objects with its camera. Presented at SIICUSP 2023, a research symposium at USP.',
      sensor: {
        intro: 'I wrote the firmware in C++. The brake lives there, so the robot stops without waiting for the computer.',
        label: 'Distance to the obstacle',
        drawing: 'Drawing of the robot facing an obstacle',
        limit: '30\u00a0cm',
        moving: 'Motors running',
        stopped: 'Motors stopped, LED on',
      },
      image: 'Wheeled robot with an ultrasonic sensor, a breadboard and a phone mount',
      tools: ['C++', 'ESP-32', 'HTTP over Wi-Fi', 'YOLOv8 for vision'],
      links: [
        { label: 'Code on GitHub', href: 'https://github.com/EnzoTM/R2_D2' },
        { label: 'Video of the robot', href: 'https://youtu.be/CpQgbSK8gVE' },
        { label: 'Certificate', href: 'https://drive.google.com/file/d/1yw5TbL3bTsvKT0r6YJKZV02f3wh_FrvR/view' },
      ],
    },

    moreHeading: 'Side projects',
    overtone: {
      name: 'Overtone',
      role: 'Individual project',
      text: 'A mixer for Windows that stays on screen and controls the volume of each app.',
      image: 'Overtone window with the system volume and separate controls for Spotify, Discord and Google Chrome',
      tools: ['Python', 'PyQt5', 'Windows Core Audio'],
      link: { label: 'Overtone code', href: 'https://github.com/Peloro/overtone-volume-overlay' },
    },
    pets: {
      name: 'Recognizing pets from photos',
      role: 'Individual assignment for Image Processing',
      text: 'Given a photo, the program looks for others of the same animal. I compared six descriptors: the best is right about ten times as often as chance, and color helped more than shape.',
      image: 'Search photo of a black dog, followed by the five closest photos. The first three are of the same dog.',
      hits: ['Search', 'Right', 'Right', 'Right', 'Wrong', 'Wrong'],
      bars: {
        caption: 'Accuracy identifying 38 pets',
        rows: [['Best method', 28, '28%', ''], ['Chance', 2.6, '2.6%', '']],
      },
      tools: ['Python', 'OpenCV', 'scikit-learn', 'Pandas'],
      link: { label: 'Code and report', href: 'https://github.com/Peloro/T03-Classificador_Pets' },
    },
  },

  experience: {
    id: 'experience',
    heading: 'Experience and education',
    years: [2023, 2024, 2025, 2026, 2027],
    lanes: [
      {
        place: 'InPlay Baseball Analytics',
        role: 'Founder and full-stack developer, 2026 to present',
        text: 'A SaaS in production, with more than 20 paying teams and a partnership with Liga Paulista de Beisebol.',
        bars: [{ from: 2026, to: 2027, label: 'Founder', planned: false }],
      },
      {
        place: 'Warthog Robotics, USP',
        role: 'Developer in 2023, promoted to Lead Developer in 2024, until 2025',
        text: 'Locomotion for assistive robots with ROS: navigation, obstacle avoidance and motion control.',
        bars: [
          { from: 2023, to: 2024.5, label: 'Developer', planned: false },
          { from: 2024.5, to: 2026, label: 'Lead', planned: false },
        ],
      },
      {
        place: 'University of São Paulo, ICMC',
        role: 'Bachelor of Science in Computer Science, 2023 to 2027',
        text: 'For coursework, I built the pet recognition and a 3D scene in OpenGL with Phong lighting.',
        bars: [
          { from: 2023, to: 2027, label: 'Degree', planned: false },
          { from: 2027, to: 2028, label: 'Expected', planned: true },
        ],
      },
    ],
  },

  about: {
    id: 'about',
    heading: 'About me',
    photo: 'Pedro Louro Fernandes',
    paragraphs: [
      'I enrolled at the University of São Paulo in 2023 and ended up in robotics in my first year. Three years later, I founded InPlay and traded robots for baseball.',
      'What I enjoy most is taking a subject full of rules and turning it into a reliable system. When I’m not coding, I’m usually playing an FPS or some single-player game.',
    ],
  },

  skills: {
    heading: 'Skills',
    intro: 'Pick a project to see what I used in it.',
    also: 'I also know',
    projects: { inplay: 'InPlay', caco: 'CacoAI', robot: 'SIICUSP robot', warthog: 'Warthog Robotics', overtone: 'Overtone', pets: 'Pets' },
    groups: [
      {
        name: 'Languages',
        items: [['TypeScript', 'inplay'], ['JavaScript', 'inplay'], ['Python', 'caco warthog overtone pets'], ['C++', 'robot warthog'], ['SQL', 'caco']],
      },
      {
        name: 'Web and mobile',
        items: [['React', 'inplay'], ['Node.js', 'inplay'], ['Express', 'inplay'], ['Capacitor', 'inplay'], ['HTML5 and CSS3', 'inplay'], ['FastAPI', 'caco']],
      },
      {
        name: 'Data and AI',
        items: [['MongoDB', 'inplay'], ['IndexedDB', 'inplay'], ['LLMs', 'caco'], ['OpenCV', 'pets'], ['NumPy', 'pets'], ['Pandas', 'pets'], ['TensorFlow', 'robot']],
      },
      {
        name: 'Testing and infrastructure',
        items: [['Vitest', 'inplay'], ['Playwright', 'inplay'], ['GitHub Actions', 'inplay'], ['Sentry', 'inplay'], ['pytest', 'caco']],
      },
      {
        name: 'Development tools',
        items: [['Claude Code', 'inplay'], ['Subagents', 'inplay'], ['Hooks', 'inplay'], ['Git', 'inplay caco robot warthog overtone pets']],
      },
      { name: 'Robotics', items: [['ROS', 'warthog'], ['ESP-32', 'robot']] },
    ],
    alsoItems: 'C, Java, PyTorch, Docker and Linux',
    languagesLabel: 'Languages:',
    languages: 'advanced English, Cambridge B2 certified, and native Portuguese',
  },

  contact: {
    id: 'contact',
    heading: 'Contact',
    text: 'If you want to talk about a role or a project, send me an email.',
  },
};

export default en;

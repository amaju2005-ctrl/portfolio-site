export const navigation = [
  { id: 'launchpad', label: 'About' },
  { id: 'payload', label: 'Projects' },
  { id: 'workshop', label: 'Prototypes' },
  { id: 'flight-log', label: 'Experience' },
  { id: 'transmission', label: 'Contact' },
];

export const projects = [
  {
    code: 'NOW',
    name: 'Pal',
    type: 'Social planning app',
    description:
      'My main project right now. Pal helps friends in London find things to do, agree on a date, and keep track of who’s doing what and who owes what.',
    evidence: [
      'Discover things to do in London',
      'Vote on dates and see who’s in',
      'Join from a link with just your name',
    ],
    signal: 'Current focus · London pilot',
    path: '/pal',
    detailAction: 'See how Pal works',
    href: null,
    tone: 'cream',
  },
  {
    code: 'P-01',
    name: 'HomePlate',
    type: 'Founder · Consumer marketplace',
    description:
      'Exploring whether home-cooked food can feel more personal, trustworthy, and worth returning to when the person behind it is part of the experience.',
    evidence: [
      '100+ customer and home-cook interviews',
      '50+ early sign-ups',
      '20K+ organic views from early storytelling',
    ],
    signal: 'Building and validating',
    path: '/homeplate',
    detailAction: 'Read the project story',
    href: 'https://homeplate-customer.vercel.app/login',
    action: 'Open HomePlate',
    tone: 'lime',
  },
  {
    code: 'P-02',
    name: 'Buddy Up',
    type: 'Founder’s Associate · Social impact',
    description:
      'Supported an accessibility-first social platform helping disabled people build meaningful friendships and relationships.',
    evidence: [
      'Worked across fundraising and commercial strategy',
      'Contributed to securing its first £1,000 in grants',
      'Supported social growth that increased the following by 300%',
      'Turned user feedback into accessibility improvements',
    ],
    signal: 'Past work · Strategy and growth',
    path: '/buddy-up',
    detailAction: 'Read about the work',
    href: 'https://www.buddyup.network/',
    action: 'Visit Buddy Up',
    tone: 'orange',
  },
  {
    code: 'P-03',
    name: 'Startup notes',
    type: 'Independent writing · Product research',
    description:
      'Using products first, then writing about the behaviour behind them. The first piece looks at Promethee, Goldfish, and how tools for focus and memory can reshape the way we work.',
    evidence: [
      'Products and startups I genuinely use',
      'How technology changes behaviour, work, and everyday life',
      'One current piece explores Promethee, Goldfish, and productivity',
    ],
    signal: 'Products, behaviour and belief',
    path: '/writing',
    detailAction: 'Explore my writing',
    href: 'https://abhishekmaju.substack.com/p/memory-and-work?r=6xkhen',
    action: 'Read the article',
    tone: 'blue',
  },
  {
    code: 'P-04',
    name: 'Writing in public',
    type: 'Newsletter · Podcast in development',
    description:
      'Using writing to make sense of the startups I use, the questions I keep returning to, and what I am learning in public.',
    evidence: [
      '1,000+ Substack views in 90 days',
      'A consistently growing subscriber base',
      '“The Potential Paradox” is one of my favourite essays',
    ],
    signal: 'Learning where people can see it',
    path: '/writing',
    detailAction: 'Explore my writing',
    href: 'https://substack.com/@abhishekmaju',
    action: 'Read my Substack',
    tone: 'cream',
  },
];

export const experiments = [
  {
    code: 'LAB-01',
    name: 'Twenty',
    status: 'Prototype · In development',
    description:
      'A trust-first career relationship engine that identifies 20 people worth speaking to and drafts thoughtful outreach for the user to review.',
    path: '/twenty',
    href: 'https://twenty-gamma-ten.vercel.app/',
  },
  {
    code: 'LAB-02',
    name: 'Atomic Goals',
    status: '50+ users in 2 days',
    description:
      'A goal-planning platform that turns ambitions into actionable phases, habits, and tasks. Built with Base44.',
    path: null,
    href: 'https://atomicgoals.base44.app',
  },
  {
    code: 'LAB-03',
    name: 'Nutrition Logger',
    status: 'Personal prototype',
    description:
      'A personal tool for tracking calories and protein, adding meals quickly, reviewing daily history, and exporting data.',
    path: null,
    href: 'https://nutrition-logger-9gzaaj3vg-amaju2005-ctrls-projects.vercel.app/',
  },
];

export const experience = [
  {
    date: '2026 · Now',
    organisation: 'Deloitte',
    role: 'Finance Transformation Analyst',
    note: 'Technology & Transformation practice in Manchester, following a 2025 Finance Transformation internship.',
  },
  {
    date: '2025 · 2026',
    organisation: 'Warwick Consulting Society',
    role: 'President',
    note: 'Led 1,000+ active members and an audience of 10,000+ social-media followers, secured £20,000 in sponsorships, and delivered the London Consulting Summit at The Shard.',
  },
  {
    date: 'Leadership',
    organisation: 'Warwick Kickstart',
    role: 'Startup Pitch Competition organiser',
    note: 'Organised the competition at The Shard, increased applications fivefold to 500, and secured 10 major employers including Jaguar Land Rover, IBM, and EY.',
  },
  {
    date: '2024 · 2026',
    organisation: 'Headstart Global',
    role: 'Project Director',
    note: 'Led 10 consulting projects for venture-backed businesses, managed four-person teams, delivered every project on time, and achieved 100% client retention.',
  },
  {
    date: '2025',
    organisation: 'SOTA',
    role: 'Growth & Development Intern',
    note: 'Sourced and evaluated 12+ strategic partnerships across content creators, headset manufacturers, and developer communities.',
  },
  {
    date: '2024',
    organisation: 'Voiz Academy',
    role: 'Summer Associate',
    note: 'Built a lead-generation database of 100+ climate professionals, researched 10 partnership opportunities, and contributed to improved satisfaction and retention.',
  },
];

export const cockpitQuestions = [
  {
    question: 'What are you building toward?',
    answer:
      'I am trying to solve real problems and create value where I can. That means learning across industries, listening to different perspectives, and developing the judgement to tackle current problems as the world changes.',
  },
  {
    question: 'What are you learning?',
    answer:
      'What creates repeat behaviour, how conviction forms, and why some businesses earn the right to matter to people.',
  },
  {
    question: 'How do you work?',
    answer:
      'I start with conversations and evidence, then turn what I learn into a clearer narrative or a practical experiment.',
  },
  {
    question: 'Why a rocket?',
    answer:
      'Because this is a record of motion, not arrival. I am still building, testing, and working out the destination.',
  },
];

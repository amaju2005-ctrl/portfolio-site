import type { Metadata } from 'next';

import { SITE_URL } from './site-config';

export type WorkPageData = {
  path: string;
  code: string;
  eyebrow: string;
  title: string;
  status: string;
  description: string;
  introduction: string;
  proof: ReadonlyArray<{
    value: string;
    label: string;
  }>;
  sections: ReadonlyArray<{
    label: string;
    title: string;
    body: string;
  }>;
  links: ReadonlyArray<{
    href: string;
    label: string;
  }>;
  next: {
    href: string;
    label: string;
  };
};

export const workPages = {
  homeplate: {
    path: '/homeplate',
    code: 'P-01',
    eyebrow: 'Founder · Consumer marketplace',
    title: 'HomePlate',
    status: 'Building and validating',
    description:
      'HomePlate explores whether home-cooked food can feel more personal, trustworthy and worth returning to when the person behind it is part of the experience.',
    introduction:
      'An exploration of trust, repeat behaviour and the relationship between the person making the food and the person ordering it.',
    proof: [
      { value: '100+', label: 'Customer and home-cook interviews' },
      { value: '50+', label: 'Early sign-ups' },
      { value: '20K+', label: 'Organic views from early storytelling' },
    ],
    sections: [
      {
        label: 'The question',
        title: 'Can trust make home-cooked food feel different?',
        body: 'HomePlate started with a simple question: whether people would value home-cooked food differently when the story, identity and care of the person behind it were visible.',
      },
      {
        label: 'The work',
        title: 'Start with conversations, not assumptions.',
        body: 'I tested the idea through more than 100 conversations with customers and home cooks, gathered early sign-ups, and used public storytelling to understand which parts of the idea resonated.',
      },
      {
        label: 'The focus now',
        title: 'Understand what earns a return visit.',
        body: 'The work remains at the building and validation stage. The focus is on trust, repeat behaviour and whether the relationship with the cook can become part of why somebody returns.',
      },
    ],
    links: [
      {
        href: 'https://homeplate-customer.vercel.app/login',
        label: 'Open HomePlate',
      },
    ],
    next: { href: '/twenty', label: 'Next: Twenty' },
  },
  twenty: {
    path: '/twenty',
    code: 'LAB-01',
    eyebrow: 'Prototype · Career relationships',
    title: 'Twenty',
    status: 'Currently developing',
    description:
      'Twenty is a trust-first career relationship engine that identifies 20 people worth speaking to and drafts thoughtful outreach for the user to review.',
    introduction:
      'A prototype for making professional networking more focused, considered and human.',
    proof: [
      { value: '20', label: 'High-value relationships identified' },
      { value: 'User review', label: 'Before any outreach is sent' },
      { value: 'Prototype', label: 'Currently in development' },
    ],
    sections: [
      {
        label: 'The problem',
        title: 'Networking is fragmented and easy to make impersonal.',
        body: 'Finding relevant people, researching them, checking contact details, writing outreach and remembering follow-ups often happens across several disconnected tools.',
      },
      {
        label: 'The prototype',
        title: 'Focus attention on the relationships that matter most.',
        body: 'Twenty turns a person’s experience and ambition into a shortlist of 20 people worth speaking to, then drafts personalised outreach for the user to review.',
      },
      {
        label: 'The principle',
        title: 'Trust first, with the user in control.',
        body: 'The prototype is designed around thoughtful outreach rather than volume. The user reviews the work before anything is sent.',
      },
    ],
    links: [
      {
        href: 'https://twenty-gamma-ten.vercel.app/',
        label: 'Explore the prototype',
      },
    ],
    next: { href: '/buddy-up', label: 'Next: Buddy Up' },
  },
  buddyUp: {
    path: '/buddy-up',
    code: 'P-02',
    eyebrow: 'Founder’s Associate · Social impact',
    title: 'Buddy Up',
    status: 'Strategy, growth and narrative',
    description:
      'Work with Buddy Up, an accessibility-first social platform helping disabled people build meaningful friendships and relationships.',
    introduction:
      'Supporting an early-stage social-impact platform across fundraising, commercial thinking, growth and the product story.',
    proof: [
      { value: '£1,000', label: 'First grants secured' },
      { value: '300%', label: 'Increase in social following' },
      { value: 'User-led', label: 'Accessibility improvements' },
    ],
    sections: [
      {
        label: 'The organisation',
        title: 'Friendship and connection designed around accessibility.',
        body: 'Buddy Up is an accessibility-first social platform focused on helping disabled people build meaningful friendships and relationships.',
      },
      {
        label: 'My contribution',
        title: 'Move between strategy, fundraising and growth.',
        body: 'My work covered fundraising and commercial strategy, contributed to the organisation’s first £1,000 in grants, and supported social growth that increased the following by 300%.',
      },
      {
        label: 'Product thinking',
        title: 'Let user feedback shape the experience.',
        body: 'I also worked with user feedback to support accessibility improvements, connecting the organisation’s wider story to the needs of the people using it.',
      },
    ],
    links: [{ href: 'https://www.buddyup.network/', label: 'Visit Buddy Up' }],
    next: { href: '/writing', label: 'Next: Writing' },
  },
  writing: {
    path: '/writing',
    code: 'LOG-01',
    eyebrow: 'Independent writing · Product research',
    title: 'Writing',
    status: 'Learning in public',
    description:
      'Writing about startups and products I use, how technology changes behaviour and work, and the questions that keep returning as I build.',
    introduction:
      'A public record of the products I use, the businesses I study and the ideas I am still working through.',
    proof: [
      { value: '1,000+', label: 'Substack views in 90 days' },
      { value: 'Growing', label: 'Subscriber base' },
      { value: 'Ongoing', label: 'Notes on products and startups' },
    ],
    sections: [
      {
        label: 'What I write about',
        title: 'Products, behaviour and the businesses behind them.',
        body: 'I write about products and startups I genuinely use, how technology changes behaviour, work and everyday life, and what makes certain ideas earn attention and belief.',
      },
      {
        label: 'Current note',
        title: 'Memory, work and tools that change how we think.',
        body: 'One current piece explores Promethee and Goldfish, looking at how tools for focus and memory can reshape the way we work.',
      },
      {
        label: 'The wider practice',
        title: 'Write to make the thinking clearer.',
        body: 'The newsletter is where I turn questions from building, researching and using products into clearer ideas. “The Potential Paradox” remains one of my favourite essays.',
      },
    ],
    links: [
      {
        href: 'https://abhishekmaju.substack.com/p/memory-and-work?r=6xkhen',
        label: 'Read Memory and Work',
      },
      {
        href: 'https://substack.com/@abhishekmaju',
        label: 'Visit my Substack',
      },
    ],
    next: { href: '/pal', label: 'Next: Pal' },
  },
  pal: {
    path: '/pal',
    code: 'NOW',
    eyebrow: 'Prototype · Social planning',
    title: 'Pal',
    status: 'Pilot in London',
    description:
      'Pal helps friends find things to do in London, vote on dates and coordinate who does what and who owes what in one place.',
    introduction:
      'Pal is my main project right now. I’m piloting it in London to see if friends can go from “we should do something” to a plan they’ll actually follow through on.',
    proof: [
      { value: 'London', label: 'Live pilot city' },
      {
        value: 'Friend groups',
        label: 'Built for friends who already know each other',
      },
      { value: 'Pilot', label: 'Live with real users' },
    ],
    sections: [
      {
        label: 'The problem',
        title: 'Plans fail before they start.',
        body: 'Getting friends together means answering the same questions across several messages: when is everyone free, who is booking, and who owes what? The answers are easy to lose in a group chat.',
      },
      {
        label: 'The prototype',
        title: 'One place for the whole plan.',
        body: 'Pick an activity from curated London listings, vote on dates, see who is in, and keep track of tasks and costs. Pal sends reminders when someone needs to respond. Friends can join from a link using just their name.',
      },
      {
        label: 'The focus now',
        title: 'Will friends use Pal to make a second plan?',
        body: 'The test is whether a group can make a plan in Pal without a separate group chat and whether they come back to make a second one.',
      },
    ],
    links: [],
    next: { href: '/homeplate', label: 'Back to HomePlate' },
  },
} as const satisfies Record<string, WorkPageData>;

export function buildWorkMetadata(data: WorkPageData): Metadata {
  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: data.path,
    },
    openGraph: {
      title: `${data.title} | Abhishek Majumdar`,
      description: data.description,
      url: data.path,
      type: 'website',
      images: ['/og.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${data.title} | Abhishek Majumdar`,
      description: data.description,
      images: ['/og.png'],
    },
  };
}

export function workPageUrl(data: WorkPageData) {
  return `${SITE_URL}${data.path}`;
}

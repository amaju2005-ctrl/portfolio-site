export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  'https://abhishek-majumdar-portfolio.vercel.app';

export const PROFILE_LINKS = {
  linkedin: 'https://www.linkedin.com/in/abhishek-majumdar-5964a228a',
  substack: 'https://substack.com/@abhishekmaju',
  github: 'https://github.com/amaju2005-ctrl',
  calendar: 'https://calendar.app.google/s9nLFUV84N37rw9n9',
} as const;

export const PROJECT_LINKS = {
  pal: 'https://joinpal.app/',
  homeplate: 'https://homeplate-customer.vercel.app/login',
  buddyUp: 'https://www.buddyup.network/',
  twenty: 'https://twenty-gamma-ten.vercel.app/',
} as const;

export interface StartupInfo {
  name: string;
  role: string;
  status: string;
  period: string;
  tagline: string;
  description: string;
  highlights: string[];
  url: string;
  ctaLabel: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location?: string;
  notes?: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  kind: 'github' | 'x' | 'linkedin' | 'website' | 'other';
}

export interface ProfileData {
  name: string;
  domain: string;
  headline: string;
  location: string;
  bio: string[];
  email: string;
  startup: StartupInfo;
  education: EducationItem[];
  socials: SocialLink[];
}

/**
 * Edit this file to update all personal information on minghanli.com.
 */
export const profile: ProfileData = {
  name: 'Minghan Li',
  domain: 'minghanli.com',
  headline: 'Founder & Builder',
  location: 'Building from zero to one',
  bio: [
    'I build software products with a focus on clarity, craft, and real-world utility.',
    'Currently focused full-time on building my startup—turning a sharp problem into a fast, thoughtful product people rely on every day.',
  ],
  email: 'hello@minghanli.com',

  startup: {
    name: 'Your Startup Name',
    role: 'Founder',
    status: 'Building',
    period: '2026 — Present',
    tagline: 'A concise one-line pitch describing what your startup does.',
    description:
      'Describe the core problem you are solving, who you are building for, and why now. Keep it crisp—two to three sentences that make an investor, customer, or collaborator want to click through and learn more.',
    highlights: ['Product & Engineering', 'Early Access'],
    url: 'https://minghanli.com',
    ctaLabel: 'Visit website',
  },

  education: [
    {
      school: 'Your University',
      degree: 'B.S. in Computer Science',
      period: '2022 — 2026',
      location: 'City, Country',
      notes: 'Focus on systems, AI, and product engineering.',
    },
  ],

  socials: [
    {
      label: 'GitHub',
      handle: '@theBEST-git',
      href: 'https://github.com/theBEST-git',
      kind: 'github',
    },
    {
      label: 'X / Twitter',
      handle: '@minghanli',
      href: 'https://x.com/minghanli',
      kind: 'x',
    },
    {
      label: 'LinkedIn',
      handle: 'in/minghanli',
      href: 'https://linkedin.com/in/minghanli',
      kind: 'linkedin',
    },
  ],
};

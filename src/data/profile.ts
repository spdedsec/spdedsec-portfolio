export interface SiteMeta {
  title: string;
  description: string;
  author: string;
  handle: string;
  brandName: string;
  availabilityLabel: string;
  locale: string;
  themeColor: string;
  ogImagePath: string;
  ogImageAlt: string;
}

export interface HeroMetaItem {
  label: string;
  value: string;
  href?: string;
}

export interface ContactLinks {
  email: string;
  mailtoHref: string;
  whatsappHref: string;
  whatsappDisplay: string;
  githubHref: string;
  githubDisplay: string;
  studioHref: string;
  studioDisplay: string;
}

export const SITE_META: SiteMeta = {
  title: 'Satya Prakash (spdedsec) — Full-Stack, D2C & Systems Engineer',
  description:
    'Portfolio of Satya Prakash (spdedsec): full-stack web engineering, D2C storefronts, Rust compilers, developer tooling, and transparent INR project packages from Patna, India.',
  author: 'Satya Prakash',
  handle: 'spdedsec',
  brandName: 'SATYA PRAKASH',
  availabilityLabel: 'AVAILABLE FOR WORK',
  locale: 'en_IN',
  themeColor: '#F7F6F2',
  ogImagePath: '/og-image.png',
  ogImageAlt:
    'Satya Prakash (spdedsec) — Full-Stack, D2C Commerce & Systems Engineering Portfolio',
};

export const HERO_CONTENT = {
  eyebrow: 'Full-Stack Engineering · D2C Storefronts · Systems Tooling',
  headline: 'Full-stack products, D2C commerce, and low-level developer tooling.',
  subcopy:
    'Satya Prakash (spdedsec) — B.Sc. Physics undergraduate, independent software engineer, and founder of Velvex Labs. Building static-first Astro and Next.js platforms, Rust compilers, and zero-bloat CLI systems.',
  primaryCta: {
    label: 'Explore Selected Work',
    href: '#work',
  },
  secondaryCta: {
    label: 'GitHub (@spdedsec) ↗',
    href: 'https://github.com/spdedsec',
  },
} as const;

export const HERO_META: readonly HeroMetaItem[] = [
  {
    label: 'Location',
    value: 'Patna, India (Remote Worldwide)',
  },
  {
    label: 'Core Stack',
    value: 'Next.js · Astro · Rust · TypeScript',
  },
  {
    label: 'Turnaround',
    value: '3 Days – 3 Weeks',
  },
  {
    label: 'Source & Code',
    value: 'github.com/spdedsec',
    href: 'https://github.com/spdedsec',
  },
];

export const ABOUT_BIO = {
  heading: 'About & Engineering Background',
  lead: 'Physics rigor applied to software architecture, print-grade typography, and production web systems.',
  paragraphs: [
    'I am Satya Prakash (spdedsec), a B.Sc. Physics undergraduate, full-stack & systems developer, and founder of Velvex Labs based in Patna, India. Across 102 public repositories as a GitHub Developer Program member, my work spans from static-first storefronts and high-integrity payment backends to bytecode virtual machines and terminal interfaces.',
    'Beyond software, I am a self-published STEM author and LaTeX/Typst typesetter — authoring 6"×9" technical monographs such as a 266+ page bilingual Typst science question bank and an 84-page LaTeX/TikZ revision manual compiled with zero overfull box errors. That same Swiss print discipline shapes every interface I ship: strict hierarchy, measurable performance, and zero decorative bloat.',
  ],
  credentials: [
    { label: 'Education', value: 'B.Sc. Physics Undergraduate' },
    { label: 'Membership', value: 'GitHub Developer Program (102 public repos)' },
    { label: 'Studio', value: 'Velvex Labs (velvexlabs.in)', href: 'https://www.velvexlabs.in/' },
    { label: 'Publishing', value: 'Self-Published STEM Author · LaTeX / Typst' },
  ],
} as const;

export const CONTACT_LINKS: ContactLinks = {
  email: 'legendsatya7272@gmail.com',
  mailtoHref: 'mailto:legendsatya7272@gmail.com?subject=Project%20Enquiry%20%E2%80%94%20Satya%20Prakash',
  whatsappHref: 'https://wa.me/919709488957',
  whatsappDisplay: 'WhatsApp (+91 97094 88957)',
  githubHref: 'https://github.com/spdedsec',
  githubDisplay: 'github.com/spdedsec',
  studioHref: 'https://www.velvexlabs.in/',
  studioDisplay: 'velvexlabs.in',
};

export const FOOTER_CONTENT = {
  ctaHeading: "Have a project or remote role? Let's ship it.",
  ctaSubcopy:
    'Available for select freelance builds, technical architecture engagements, and remote full-stack or systems engineering roles.',
  copyright: '© 2026 Satya Prakash · Built with Astro · Zero Bloat.',
} as const;

export function buildPersonJsonLd(siteUrl: string) {
  const normalizedSite = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Satya Prakash',
    alternateName: 'spdedsec',
    url: `${normalizedSite}/`,
    image: `${normalizedSite}${SITE_META.ogImagePath}`,
    email: `mailto:${CONTACT_LINKS.email}`,
    jobTitle: 'Full-Stack & Systems Engineer',
    description: SITE_META.description,
    worksFor: {
      '@type': 'Organization',
      name: 'Velvex Labs',
      url: 'https://www.velvexlabs.in/',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://github.com/spdedsec',
      'https://www.velvexlabs.in/',
      'https://www.npmjs.com/package/@vecsa/cli',
      'https://open-vsx.org/extension/spdedsec/shae-vscode',
    ],
    knowsAbout: [
      'Full-Stack Web Engineering',
      'Astro',
      'Next.js',
      'TypeScript',
      'Rust',
      'Compiler & VM Engineering',
      'PostgreSQL & Supabase RLS',
      'D2C E-Commerce Systems',
      'LaTeX & Typst Typesetting',
    ],
  };
}

export interface ServicePackage {
  name: string;
  timeline: string;
  price: string;
  deliverables: string[];
  mailtoHref: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  packages: ServicePackage[];
}

function buildEnquiryMailto(packageName: string): string {
  const subject = `Project Enquiry: ${packageName}`;
  const body = `Hi Satya,\n\nI would like to enquire about the "${packageName}" package.\n\nProject brief / timeline:\n`;
  return `mailto:legendsatya7272@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  {
    id: 'identity',
    index: '01',
    title: 'Identity',
    subtitle: 'Visual foundations, typography systems, and brand architecture.',
    packages: [
      {
        name: 'Brand identity',
        timeline: '7–10 days',
        price: '₹25,000',
        deliverables: [
          'Primary wordmark, monogram & scalable SVG marks',
          'Color palette with WCAG contrast tokens & type pairing',
          'Usage guidelines PDF & production export kit',
        ],
        mailtoHref: buildEnquiryMailto('Brand identity'),
      },
      {
        name: 'Brand strategy + identity',
        timeline: '2–3 weeks',
        price: '₹65,000',
        deliverables: [
          'Market positioning, messaging hierarchy & tone of voice',
          'Complete visual system, grid rules & custom iconography',
          'Launch collateral templates & Figma/code design tokens',
        ],
        mailtoHref: buildEnquiryMailto('Brand strategy + identity'),
      },
    ],
  },
  {
    id: 'design-engineering',
    index: '02',
    title: 'Design & Engineering',
    subtitle: 'Static-first sites, D2C storefronts, and custom web software.',
    packages: [
      {
        name: 'Landing page',
        timeline: '3–4 days',
        price: '₹14,000',
        deliverables: [
          'Custom responsive design engineered in Astro & Tailwind CSS',
          'Sub-second load, SEO metadata, Open Graph & schema markup',
          'Vercel deployment & domain/SSL setup',
        ],
        mailtoHref: buildEnquiryMailto('Landing page'),
      },
      {
        name: 'Business or portfolio website',
        timeline: '10–14 days',
        price: '₹40,000',
        deliverables: [
          'Multi-page or structured editorial architecture with CMS/MDX option',
          'Interactive filtering, accessible navigation & 100-target Lighthouse',
          'Analytics-ready build, sitemap & technical handover',
        ],
        mailtoHref: buildEnquiryMailto('Business or portfolio website'),
      },
      {
        name: 'E-commerce',
        timeline: '2–3 weeks',
        price: '₹65,000',
        deliverables: [
          'Full-stack D2C storefront (Next.js / Supabase / PostgreSQL RLS)',
          'Server-verified checkout, Razorpay HMAC webhooks & transactional email',
          'Admin catalog management, order tracking & inventory sync',
        ],
        mailtoHref: buildEnquiryMailto('E-commerce'),
      },
      {
        name: 'Custom web application',
        timeline: '3–5 weeks',
        price: '₹1,10,000',
        deliverables: [
          'Bespoke full-stack application, REST/RPC APIs & auth flows',
          'Database schema design, role-based access & automated tests',
          'CI/CD pipeline, observability & production deployment',
        ],
        mailtoHref: buildEnquiryMailto('Custom web application'),
      },
    ],
  },
  {
    id: 'performance-care',
    index: '03',
    title: 'Performance & Care',
    subtitle: 'Speed diagnostics, accessibility fixes, and ongoing reliability.',
    packages: [
      {
        name: 'Performance & SEO audit',
        timeline: '48 hours',
        price: '₹8,000',
        deliverables: [
          'Core Web Vitals, bundle & waterfall trace breakdown',
          'WCAG AA contrast, semantic landmark & structured data audit',
          'Prioritized action report with concrete code-level patches',
        ],
        mailtoHref: buildEnquiryMailto('Performance & SEO audit'),
      },
      {
        name: 'Ongoing maintenance',
        timeline: 'Monthly (48h SLA)',
        price: '₹6,000/mo',
        deliverables: [
          'Dependency & security patches with regression checks',
          '48-hour SLA for content updates, copy edits & minor features',
          'Uptime, Core Web Vitals & deployment health monitoring',
        ],
        mailtoHref: buildEnquiryMailto('Ongoing maintenance'),
      },
    ],
  },
];

export const PRICING_FOOTNOTE =
  'Timelines start once content, assets, and the 50% advance deposit are received. International USD rates available on request.';

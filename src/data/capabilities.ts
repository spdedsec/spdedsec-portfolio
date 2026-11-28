export interface CapabilityGroup {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const CAPABILITIES: readonly CapabilityGroup[] = [
  {
    index: '01',
    title: 'Frontend & Static',
    summary: 'Zero-bloat static architectures, accessible interfaces, and optical typography.',
    items: [
      'Astro 7 · Next.js 15 · React 19',
      'TypeScript · Tailwind CSS v4',
      'WCAG AA · Semantic HTML5 · JSON-LD',
      'Core Web Vitals & 100 Lighthouse tuning',
    ],
  },
  {
    index: '02',
    title: 'Backend & Auth',
    summary: 'Integrity-first APIs, payment verification, and row-level data isolation.',
    items: [
      'Supabase Postgres · Row-Level Security',
      'Razorpay HMAC-SHA256 & Webhooks',
      'PKCE OAuth · Passwordless OTP · Resend',
      'Crystal HTTP · REST APIs · Docker / OCI',
    ],
  },
  {
    index: '03',
    title: 'Systems & CLI',
    summary: 'Compilers, native binaries, interactive terminal UIs, and automated pipelines.',
    items: [
      'Rust 2024 · Cranelift JIT · LLVM / WASM',
      'Bytecode VMs · LSP / DAP Tooling',
      'Node.js ESM · Split-Pane Terminal UIs',
      'Python 3.11+ · Typer · SQLite · pytest',
    ],
  },
  {
    index: '04',
    title: 'Design & Typesetting',
    summary: 'Swiss grid discipline combined with print-grade STEM publishing workflows.',
    items: [
      'Apple HIG · Swiss Editorial Grid Systems',
      'LaTeX · TikZ · pgfplots · circuitikz',
      'Typst Technical Monograph Layouts',
      'SVG Brand Marks & Design Token Systems',
    ],
  },
];

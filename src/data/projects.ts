export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectSubEntry {
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  proofPoints: string[];
  links: ProjectLink[];
}

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  proofPoints: string[];
  links: ProjectLink[];
  subEntries?: ProjectSubEntry[];
}

export const PROJECTS: readonly ProjectEntry[] = [
  {
    id: 'shae-apparels',
    index: '01',
    title: 'Shae Apparels',
    category: 'Full-Stack D2C E-Commerce',
    summary:
      'Production heavyweight garment storefront (320–480 GSM) engineered with server-verified cart pricing, Razorpay HMAC-SHA256 webhook verification, automated Qikink print-on-demand dispatch, Resend transactional receipts, and passwordless Supabase OTP authentication.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase RLS', 'Razorpay', 'Qikink POD', 'Resend'],
    proofPoints: [
      '17 App Router API routes covering checkout, webhooks, 6-hour cron sync & admin diagnostics',
      'Server-side price validation & HMAC-SHA256 signature verification on checkout/webhooks',
      'Qikink POD integration enforcing <=15-char order identifiers with idempotent fulfillment',
      'Height/weight size recommender, keyboard shortcuts (/, C, ESC) & 12-probe verification suite',
    ],
    links: [
      {
        label: 'Live Storefront ↗',
        href: 'https://shae-apparels.vercel.app',
      },
    ],
  },
  {
    id: 'shae-language',
    index: '02',
    title: 'Shae Language & VS Code Extension',
    category: 'Systems Programming Language & IDE Tooling',
    summary:
      'Strict, semicolon-free systems scripting language (v0.8.0) built in Rust 2024 with a 70-opcode bytecode VM, Cranelift JIT SSA compiler, LLVM IR / WebAssembly / direct ELF-PE targets, supervised actors, embedded SQLite, and a published OpenVSX IDE extension.',
    stack: ['Rust 2024', 'Cranelift JIT', 'LLVM IR / WASM', 'SQLite', 'LSP / DAP', 'TypeScript'],
    proofPoints: [
      '68 Rust source modules with 290+ passing tests across 102 test suites',
      '70 VM opcodes paired with Cranelift JIT native x86_64/aarch64 compilation',
      'Built-in LSP server, DAP debugger, formatter, linter, package manager & embedded Web IDE',
      'Verified OpenVSX extension (spdedsec/shae-vscode) with 459 downloads & TextMate grammar',
    ],
    links: [
      {
        label: 'GitHub Repository ↗',
        href: 'https://github.com/spdedsec/shae',
      },
      {
        label: 'OpenVSX Extension ↗',
        href: 'https://open-vsx.org/extension/spdedsec/shae-vscode',
      },
      {
        label: 'Shae Web ↗',
        href: 'https://shae-web.vercel.app',
      },
    ],
  },
  {
    id: 'vecsa-cli',
    index: '03',
    title: '@vecsa/cli',
    category: 'Published npm Package & Terminal Messaging Client',
    summary:
      'Zero-bloat Node.js ESM terminal client and interactive split-pane TUI for the Vecsa messaging platform. Implements an ephemeral loopback PKCE OAuth server (127.0.0.1:4020), Supabase Realtime live streams, keyset cursor pagination, and private RLS attachments.',
    stack: ['Node.js ESM', 'TypeScript', 'Supabase Realtime', 'PKCE OAuth', 'PostgreSQL RLS'],
    proofPoints: [
      'Published on npm (v0.4.0, 980 monthly downloads) & GitHub Releases (v0.4.1 cross-platform builds)',
      '12 CLI commands plus interactive split-pane terminal UI with live Realtime updates',
      'Loopback PKCE OAuth flow storing user-scoped tokens with 0600 file permissions (zero service-role keys)',
      'Keyset cursor message pagination and private attachment uploads up to 8 MB',
    ],
    links: [
      {
        label: 'npm Package ↗',
        href: 'https://www.npmjs.com/package/@vecsa/cli',
      },
      {
        label: 'Releases ↗',
        href: 'https://github.com/spdedsec/vecsa-releases',
      },
      {
        label: 'Vecsa Web ↗',
        href: 'https://vecsa-rho.vercel.app',
      },
    ],
  },
  {
    id: 'crystal-api-and-loopstash',
    index: '04',
    title: 'Shae Crystal REST API & Loopstash',
    category: 'Containerized Microservice & Media Archiving CLI',
    summary:
      'Two focused systems utilities: a statically compiled Crystal 1.13 microservice deployed on Vercel Fluid compute containers, and a cross-platform Python 3.11+ CLI engine for deduplicated media archiving and resumable YouTube publishing.',
    stack: ['Crystal 1.13', 'Alpine OCI', 'Python 3.11+', 'Typer / Rich', 'SQLite', 'YouTube OAuth 2.0'],
    proofPoints: [
      'Crystal API: static release binary in multi-stage Alpine 3.19 container with 6 REST/health routes & Apple HIG explorer',
      'Loopstash: 105/105 pytest tests passing across Ubuntu, macOS & Windows (Python 3.11–3.13 CI matrix)',
    ],
    links: [],
    subEntries: [
      {
        title: 'Shae Crystal REST API',
        subtitle: 'Static Crystal 1.13 Container Microservice',
        summary:
          'Statically compiled Crystal 1.13 HTTP server packaged in a non-root Alpine 3.19 OCI container for Vercel Fluid compute, serving 6 JSON/REST routes with CORS preflight and a content-negotiated Apple HIG API explorer.',
        stack: ['Crystal 1.13', 'Alpine 3.19', 'Vercel Containers'],
        proofPoints: [
          'Single static binary with container HEALTHCHECK & dynamic $PORT binding',
          'Content-negotiated GET / (Apple HIG Explorer HTML or JSON) + /health + /items CRUD',
        ],
        links: [
          {
            label: 'GitHub ↗',
            href: 'https://github.com/spdedsec/shae-crystal-rest-api',
          },
          {
            label: 'Live Explorer ↗',
            href: 'https://shae-crystal-rest-api.vercel.app',
          },
        ],
      },
      {
        title: 'Loopstash',
        subtitle: 'Cross-Platform Media Archiving & Publishing CLI',
        summary:
          'Python 3.11+ CLI built with Typer, Rich, SQLite, and ffmpeg for Reels-only archiving with shortcode + SHA-256 dual-layer deduplication, immutable JSON sidecars, and resumable 4 MB chunked YouTube OAuth 2.0 uploads.',
        stack: ['Python 3.11+', 'Typer', 'SQLite', 'ffmpeg', 'YouTube OAuth 2.0'],
        proofPoints: [
          '105/105 pytest tests passing across Linux, macOS & Windows CI with ruff checks',
          'IANA timezone scheduling, quota enforcement & OS keyring token storage',
        ],
        links: [
          {
            label: 'GitHub ↗',
            href: 'https://github.com/spdedsec/loopstash',
          },
        ],
      },
    ],
  },
];

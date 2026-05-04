# Amir Sohail — Portfolio

Personal portfolio site built with Next.js, TypeScript, Tailwind CSS, and MDX. Designed for performance, accessibility, and SEO.

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server (Turbopack)
pnpm dev

# Open http://localhost:3000
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with Turbopack |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format with Prettier |
| `pnpm format:check` | Check formatting |
| `pnpm test` | Run unit tests |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:ci` | Run tests with coverage (CI) |

## Stack

- **Framework**: [Next.js 15](https://nextjs.org) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (CSS-first config)
- **Content**: MDX via `@next/mdx`
- **Fonts**: Inter + JetBrains Mono (via `next/font`)
- **Testing**: Jest + React Testing Library
- **Linting**: ESLint + Prettier
- **CI**: GitHub Actions
- **Hosting**: Vercel (recommended)

## Architecture

```
src/
├── app/                    # Next.js App Router (pages + API routes)
│   ├── layout.tsx          # Root layout (fonts, nav, footer, JSON-LD)
│   ├── page.tsx            # Home page
│   ├── about/              # About + Resume
│   ├── contact/            # Contact form
│   ├── work/               # Projects listing
│   ├── case-studies/       # Case studies index + [slug] detail
│   ├── api/contact/        # Contact form API route
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # Dynamic robots.txt
├── components/
│   ├── ui/                 # Primitives (Button, Card, Badge, CodeBlock)
│   ├── layout/             # Header, Footer, SkipNav
│   └── sections/           # Page sections (Hero, ImpactGrid, etc.)
├── content/
│   └── case-studies/       # MDX case study files
├── lib/                    # Utilities (metadata, schema, constants)
├── styles/                 # Global CSS + design tokens
└── types/                  # Shared TypeScript interfaces
```

## Adding a Case Study

1. Create a new `.mdx` file in `src/content/case-studies/`:

```mdx
<!-- src/content/case-studies/my-new-project.mdx -->

## Context
...

## Role
...

## Process
...

## Decisions & Trade-offs
...

## Implementation
...

## Measurement
...

## Learnings
...
```

2. Add metadata to `src/lib/constants.ts` in the `CASE_STUDIES` array:

```ts
{
  slug: "my-new-project",
  title: "My New Project",
  summary: "Short summary...",
  role: "Lead Engineer",
  timeline: "6 weeks",
  tags: ["React", "TypeScript"],
  metrics: [
    { value: "+15%", label: "Conversion", description: "..." }
  ],
  date: "2025-01-01",
}
```

3. The page will be automatically available at `/case-studies/my-new-project`.

## Adding a Project

Add entries to the `PROJECTS` array in `src/lib/constants.ts`:

```ts
{
  name: "Project Name",
  description: "What it does...",
  tech: ["React", "Node.js"],
  github: "https://github.com/...",
  demo: "https://...",
}
```

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Description | Required |
|----------|-------------|----------|
| `CONTACT_EMAIL` | Email address for contact form submissions | Optional (defaults to hello@amirsohail.dev) |
| `RESEND_API_KEY` | Resend API key for sending emails | Optional (logs to console without it) |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO | Optional (defaults to https://amirsohail.dev) |

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Set environment variables in Vercel dashboard
4. Deploy

### Other platforms

Any platform that supports Next.js will work. Build with `pnpm build`, serve with `pnpm start`.

## Design System

### Color Palette (Monochrome Slate)

| Token | Light | Dark |
|-------|-------|------|
| Background | `#FAFAFA` | `#0A0A0A` |
| Surface | `#FFFFFF` | `#141414` |
| Text Primary | `#171717` | `#EDEDED` |
| Text Muted | `#525252` | `#A3A3A3` |
| Border | `#E5E5E5` | `#262626` |

### Typography

| Element | Size | Weight |
|---------|------|--------|
| H1 | 3rem (48px) | 700 |
| H2 | 2rem (32px) | 600 |
| H3 | 1.5rem (24px) | 600 |
| Body | 1.125rem (18px) | 400 |
| Small | 0.875rem (14px) | 400 |

### Fonts

- **Body**: Inter (loaded via next/font, zero layout shift)
- **Code**: JetBrains Mono

### Dark Mode

Follows system preference by default. Manual toggle in the header persists to `localStorage`.

## SEO

- Per-page metadata via `generateMetadata()` / static `metadata` export
- JSON-LD `Person` schema in root layout
- Dynamic `sitemap.xml` and `robots.txt`
- Open Graph + Twitter Card meta tags
- Canonical URLs on all pages

## Accessibility

- Skip navigation link (visible on keyboard focus)
- Semantic HTML with proper landmark roles
- ARIA labels on interactive elements
- Visible focus indicators
- High-contrast color combinations (WCAG 2.1 AA)
- Keyboard-navigable throughout

## License

MIT

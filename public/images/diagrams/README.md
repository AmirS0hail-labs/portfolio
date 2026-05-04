# Diagram Assets

Place architecture diagrams and visual assets for case studies in this directory.

## Recommended formats

- **SVG** — preferred for diagrams (scalable, small file size, dark mode compatible)
- **PNG** — for screenshots and raster images (use `@2x` for retina)
- **WebP** — for photos/complex images (smaller than PNG)

## Naming convention

```
{case-study-slug}-{description}.{ext}
```

Examples:
- `subscription-refactor-architecture.svg`
- `subscription-refactor-before-after.png`
- `onboarding-optimization-funnel.svg`
- `performance-overhaul-lighthouse.png`

## Usage in MDX

Import the `DiagramPlaceholder` component with the `src` prop:

```mdx
import { DiagramPlaceholder } from "@/components/sections/diagram-placeholder";

<DiagramPlaceholder
  src="/images/diagrams/subscription-refactor-architecture.svg"
  alt="Subscription service architecture diagram"
  caption="Fig 1: Billing pipeline after refactor"
/>
```

## Tools for creating diagrams

- [Excalidraw](https://excalidraw.com) — quick hand-drawn style diagrams
- [tldraw](https://tldraw.com) — simple sketching
- [Mermaid](https://mermaid.js.org) — code-based diagrams
- [Figma](https://figma.com) — polished professional diagrams

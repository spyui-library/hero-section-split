# Split Layout

A split hero with staggered text and opposing animated visual columns.

[Live Spy UI demo](https://spyui.online/blocks/hero-section-split)

![Rendered neutral showcase](preview.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/hero-section-split/hero-section-split
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/hero-section-split/main/r/hero-section-split.json
```

Or copy [the standalone source](components/hero-section-split.tsx) into your configured components directory and install:

```bash
npm install framer-motion@15.0.4 lucide-react@1.97.0 clsx@2.1.1 tailwind-merge@3.7.3
```

## Usage

```tsx
import HeroSplit from "@/components/hero-section-split";

export default function Example() { return <HeroSplit />; }
```

Sample content and action destinations are illustrative; use your own production copy, authorized assets and links.

## Props and behavior

items: array of {title,imageUrl} objects. Provide local or authorized images; default illustrations are neutral SVG geometry.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.

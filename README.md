# Arnava Singh – Portfolio

A premium, dark-mode portfolio website built with Next.js, TypeScript, and Tailwind CSS. Designed for London hiring managers and founders looking for Strategy & Operations, Founder's Associate/Chief of Staff, data/AI analyst, and fintech roles.

## Features

- **Dark mode only** – Clean, premium aesthetic with subtle gradients and refined typography
- **Fully responsive** – Mobile-first design that works beautifully on all devices
- **Static export** – Zero backend, deploys anywhere (Vercel, Netlify, GitHub Pages, etc.)
- **Accessible** – Semantic HTML, keyboard navigation, respects prefers-reduced-motion
- **Static and fast** – no backend, and set up for good performance, accessibility and SEO
- **Command palette** – Press `⌘K` (Mac) or `Ctrl+K` (Windows/Linux) to quickly jump between sections
- **Smooth animations** – Tasteful micro-interactions and scroll reveals using Framer Motion
- **SEO ready** – Complete metadata, Open Graph tags, generated OG image, sitemap, and robots.txt

## Tech Stack

- **[Next.js 16](https://nextjs.org/)** (App Router) – React framework with static export
- **[TypeScript](https://www.typescriptlang.org/)** – Type-safe development
- **[Tailwind CSS v4](https://tailwindcss.com/)** – Utility-first styling
- **[Framer Motion](https://www.framer.com/motion/)** – Animation library
- **[Lucide React](https://lucide.dev/)** – Beautiful icon set
- **[cmdk](https://cmdk.paco.me/)** – Command palette component
- **[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)** + **[Inter](https://fonts.google.com/specimen/Inter)** – Premium typography

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Scripts

- `npm run dev` – Start the development server (with Turbopack)
- `npm run build` – Build the site for production (outputs to `out/`)
- `npm run start` – Preview the production build locally (requires `npm run build` first)
- `npm run lint` – Run ESLint to check for code issues

## Deploying to Vercel

This site is configured for seamless deployment on Vercel with zero configuration.

### Method 1: Vercel CLI (recommended)

From this project folder:

```bash
npm install
npx vercel
```

Log in to Vercel if asked, accept the defaults, and you will get a live `*.vercel.app` URL. Run `npx vercel --prod` when you want that URL to be the production deployment.

### Method 2: Vercel Dashboard

If the project is already in a Git repository that Vercel can access, go to [vercel.com/new](https://vercel.com/new), import it, and accept the Next.js defaults.

### Custom Domain

Once deployed, you can add a custom domain in your Vercel project settings.

## Editing Content

All content is stored in a single typed file for easy editing:

**`content.ts`**

Open this file and update:

- Personal information (name, email, location, tagline)
- Hero metrics (users, transactions, etc.)
- Projects (descriptions, tech stacks, links)
- Experience, education and research
- Skills
- About section
- Contact details and social links

The TypeScript types will help catch errors and ensure consistency.

## Swapping the CV

The download CV button links to `/cv.pdf`, which is served from the `public/` folder.

To replace it:

1. Replace `public/cv.pdf` with your latest CV, keeping the same file name
2. Rebuild the site with `npm run build`

For other file formats, update the link in `content.ts` under `hero.cta` or `contact`.

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page with all sections
│   ├── globals.css         # Global styles and design tokens
│   ├── opengraph-image.tsx # Generated Open Graph image
│   ├── icon.tsx            # Favicon
│   ├── apple-icon.tsx      # Apple touch icon
│   ├── sitemap.ts          # XML sitemap
│   └── robots.ts           # Robots.txt
├── components/
│   ├── AnimatedCounter.tsx # Animated number counter
│   ├── CommandMenu.tsx     # ⌘K command palette
│   ├── Icons.tsx           # Custom SVG icons (GitHub, LinkedIn)
│   ├── Nav.tsx             # Sticky navigation
│   └── ProjectCard.tsx     # Project showcase cards
├── public/
│   └── cv.pdf              # Downloadable CV
├── content.ts              # All site content (edit this!)
├── next.config.ts          # Next.js configuration
├── package.json
└── README.md
```

## Customisation

### Colours

The accent colour and design tokens are defined in `app/globals.css` using the `@theme inline` block. The current accent is a bright emerald green (`oklch(0.76 0.18 154)`). To change it:

1. Open `app/globals.css`
2. Find `--color-accent` and `--color-accent-dark`
3. Update the values (use [oklch.com](https://oklch.com) for colour picking)

### Fonts

Fonts are loaded in `app/layout.tsx`:

- **Space Grotesk** – Display headings
- **Inter** – Body text

To change fonts, import a different Google Font and update the `--font-` variables.

### Sections

Add, remove, or reorder sections by editing `app/page.tsx`. Each section has an `id` for navigation and a corresponding entry in the command palette (`components/CommandMenu.tsx`).

## Browser Support

- Chrome, Edge, Safari, Firefox (latest 2 versions)
- Mobile Safari (iOS 14+), Chrome Mobile (Android 10+)

## Licence

This project is provided as-is. Feel free to use and modify for your own portfolio.

---

Built for Arnava Singh.

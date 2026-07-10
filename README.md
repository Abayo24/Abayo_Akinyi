# Abayo Akinyi — Portfolio

A premium, dark-mode-first portfolio built with Next.js 15, TypeScript, Tailwind CSS,
Framer Motion, and shadcn-style primitives.

## Design system

- **Palette:** near-black ink (`#05070C`), off-white text, and a signature electric-blue
  accent (`#3D5AFE`) with a deep-navy glow (`#0E1B4D`). Glassmorphism cards throughout.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (labels, tags, code-style
  section eyebrows like `// 01`) — a nod to the engineering/IDE aesthetic.
- **Signature element:** the blinking terminal cursor in the hero and the `// NN.` mono
  section labels, tying every section back to a developer's mental model.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

> **Note on fonts:** this build uses `next/font/google`, which fetches Space Grotesk, Inter,
> and JetBrains Mono at build time. This requires outbound network access to
> `fonts.googleapis.com` / `fonts.gstatic.com` (available on Vercel and most normal dev
> machines). If you're building in a fully offline/sandboxed environment, swap the
> `next/font/google` imports in `app/layout.tsx` for local font files or system fonts.

## Before you launch

1. **Resume** — `public/resume.pdf` currently contains your uploaded CV. Replace it with an
   updated PDF any time; the "Download Resume" button in the About section always points to
   `/resume.pdf`.
2. **Testimonials** — `lib/data.ts` → `testimonials` currently holds **sample placeholder
   quotes**, clearly marked as such. Swap in real client feedback before launch.
3. **Blog posts** — `lib/data.ts` → `posts` are placeholder entries linking back to the blog
   section. Wire them up to real articles (MDX, a CMS, or static pages) when ready.
4. **Contact form** — `app/api/contact/route.ts` is a stub that only logs submissions to the
   server console. Connect it to an email provider (e.g. Resend, Postmark) or a service like
   Formspree before relying on it for real leads.
5. **Images** — `og-image.png` and `favicon.ico` are referenced in `app/layout.tsx` metadata
   but not included. Add your own in `public/` (1200×630 for the OG image).
6. **Domain** — update `profile.site` in `lib/data.ts` to your real deployed URL; it feeds
   the sitemap, robots.txt, canonical metadata, and JSON-LD structured data.
7. **Socials** — the X/Twitter handle in `lib/data.ts` is a placeholder
   (`https://x.com/abayo_dev`) — update it to your real handle.

## Features implemented

- Sticky navbar with active-section highlighting, mobile menu, and a `⌘K` command palette
  (also triggerable with `/`) for jumping to any section or project.
- Scroll-reveal animations, parallax hero, animated counters, animated skill bars, and a
  scroll-progress indicator — all respecting `prefers-reduced-motion`.
- Dark mode by default with a light/dark toggle (`next-themes`).
- Searchable, filterable project grid with a case-study modal (problem, solution, features,
  challenges, results) per project.
- Testimonials carousel, certifications grid, blog preview grid, and a working contact form
  UI wired to a stub API route.
- SEO: per-page metadata, Open Graph + Twitter cards, JSON-LD `Person` schema, dynamic
  `sitemap.xml` and `robots.txt`.
- Subtle custom cursor on fine-pointer devices only (auto-disabled on touch and for
  reduced-motion users).

## Project structure

```
app/                 Routes, layout, metadata, sitemap/robots, contact API stub
components/sections/ One file per page section (hero, about, skills, projects, ...)
components/ui/       Small reusable primitives (button)
lib/data.ts          All portfolio content — edit this file to update copy
```

## Deploying

This is a standard Next.js App Router project — deploy straight to Vercel:

```bash
npx vercel
```

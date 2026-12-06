# Keshav Garg — Developer Portfolio

Personal portfolio website for **Keshav Garg** (Frontend Developer | React.js | JavaScript | Tailwind CSS | CSE-AIML @ MAIT '29).

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** SCSS Modules + Global SCSS Design Tokens + Tailwind CSS
- **3D & WebGL:** Three.js (dynamically imported interactive liquid-chrome sculpture with WebGL fallback)
- **Motion & Scroll:** GSAP + ScrollTrigger, Lenis Smooth Scroll, Framer Motion
- **UI & Icons:** Radix UI (`@radix-ui/react-dialog`), Lucide React
- **Live Data:** Server-cached Codolio API integration (`src/lib/codolio.ts`) with verified snapshot fallback

## Project Structure

- `src/app/` — App Router entry (`layout.tsx`, `page.tsx`, `resume/page.tsx`, `sitemap.ts`, `robots.ts`, `icon.svg`)
- `src/components/three/` — Interactive Three.js hero sculpture and dynamic client wrapper
- `src/components/providers/` — Unified `SmoothScrollProvider` (Lenis + GSAP ScrollTrigger sync + Framer Motion `MotionConfig`)
- `src/components/layout/` — Floating glassmorphic navigation dock and mobile drawer
- `src/components/sections/` — `HeroSection`, `AboutSection`, `ProjectsSection`, `ProjectModal`, `SkillsSection`, `ExperienceSection`, `CompetitiveSection`, `ContactSection`
- `src/components/ui/` — Desktop `CustomCursor`, `MagneticButton`, `PageLoader`, `BrandIcons`
- `src/data/portfolio.ts` — Single authoritative data file for profile, projects, skills, experience, and credentials
- `src/styles/` — SCSS design tokens, mixins, and global editorial stylesheet
- `public/images/keshav-garg.jpg` — Personal portrait photograph

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Optional Environment Variables

- `NEXT_PUBLIC_SITE_URL` — Canonical deployment URL used for Open Graph `metadataBase` and `sitemap.xml` (defaults to `https://keshav-garg-portfolio.vercel.app`).

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project in Vercel and optionally set `NEXT_PUBLIC_SITE_URL` to your production domain.
3. Deploy with the default Next.js build settings (`next build`).

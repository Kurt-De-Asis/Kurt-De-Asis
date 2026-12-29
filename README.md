# Kurt Russel Dizon De Asis — Portfolio

Personal portfolio for Kurt Russel Dizon De Asis, Full-Stack Developer and Software Engineer. Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, next-themes, and Resend.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

The contact form uses Resend. Set the following environment variable (for example in `.env.local` or Vercel project settings) to enable email delivery:

```text
RESEND_API_KEY=...
```

Without it, `/api/contact` returns a clear 503 response and the form prompts visitors to email directly. Never commit API keys.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # production server
npm run lint    # ESLint
npx tsc --noEmit
```

## Structure

- `src/constants/data.ts` — profile, skills, projects, experience, and education content
- `src/app/components/` — section components
- `src/app/api/contact/route.ts` — validated contact API with Resend integration
- `src/app/layout.tsx` — SEO metadata, JSON-LD, theme provider, and global layout
- `src/app/opengraph-image.tsx` — generated Open Graph image

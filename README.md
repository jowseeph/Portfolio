# Joseph Benedict T. Cescar | Portfolio

Next.js 14 (App Router) + TypeScript + Tailwind CSS. Static, fast, accessible, responsive.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```
Requires Node.js 18.17+.

## Edit your content
Everything lives in **`lib/data.ts`**. Anything in `[brackets]` is a placeholder:
- email, about text, interests, goals, education years
- skills (empty groups show "Add skill" chips)
- projects: add `image`, `repo`, `demo`, `tech`. Buttons only appear for links you provide, and project cards link to your GitHub profile until you add a repo URL
- experience (leave empty if none; nothing is invented)

Put screenshots in `public/projects/` and reference them like `image: "/projects/buligquest.png"`.

## Contact form
Validated client-side. Two modes:
1. **Default:** opens the visitor's email app with the message pre-filled (uses `profile.email`).
2. **Inbox delivery:** create a free form at [formspree.io](https://formspree.io), then set `NEXT_PUBLIC_FORM_ENDPOINT` (see `.env.example`).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo (Next.js is detected automatically).
3. Add environment variables `NEXT_PUBLIC_SITE_URL` (your Vercel URL) and optionally `NEXT_PUBLIC_FORM_ENDPOINT`.
4. Click **Deploy**. Every push to `main` redeploys.

Or with the CLI: `npm i -g vercel && vercel --prod`.

## Structure
`app/` pages, layout, SEO · `components/` Nav, Hero, Section, ProjectCard, ContactForm, Reveal · `lib/data.ts` content

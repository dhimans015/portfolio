# Saurabh Kumar — Portfolio

Personal portfolio site, live at **https://saurabh99.vercel.app**.

Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4, hosted on Vercel. Every push to `main` deploys to production automatically.

## Highlights

- Every page is prerendered at build time; all content lives in one typed file, `content.ts`.
- Light and dark themes with no flash on load, and CSS-only motion that respects reduced-motion settings.
- Interactive dot field drawn on a canvas, animated only while the pointer moves.
- Printable one-page résumé at `/resume` (Download PDF uses the browser's Save as PDF).
- SEO: per-page canonical links, Open Graph preview image, sitemap, robots and JSON-LD.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To check a production build:

```bash
npm run build
npm start
```

## Edit content

Text, jobs, projects, skills and certifications are all in `content.ts`. Images are in `public/`.

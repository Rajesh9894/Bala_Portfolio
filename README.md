# Balamurugan V — Business Design Specialist Portfolio

A premium, responsive portfolio built with **React + Vite + Tailwind CSS**, animated with **Framer Motion** and iconography from **Lucide React**.

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Contact form (Formspree)

The contact form sends submissions through Formspree to **velubala2001@gmail.com**.

1. Create a form at https://formspree.io and set the recipient email.
2. Copy the form endpoint (it starts with `https://formspree.io/f/`).
3. Create a `.env.local` file in the project root:

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

4. Restart the dev server after changing environment variables.

For Vercel, add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables** for Production, Preview, and Development, then redeploy. The endpoint is a public form identifier, not a secret API key.

If the variable is missing or invalid, the form shows a clear configuration error and never reports a fake success.

## WhatsApp

The hero, contact section, and footer link to WhatsApp at **+91 98842 62392** with a pre-filled message. The number and URL live in `src/data/resume.js`.

## Resume download (action required)

The **Download Resume** buttons point to:

```
public/Balamurugan-Resume.pdf
```

Place your real resume at that exact path. The link is already wired up with a `download` attribute in the navbar, hero, and footer. No placeholder PDF is included, so the download will return a 404 until you add the file.

## Deploying to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel        # first deploy / preview
vercel --prod # production deploy
```

### Option B — Git + Vercel dashboard

1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Import the repository at https://vercel.com/new.
3. Vercel auto-detects Vite. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

`vercel.json` already configures the build, SPA rewrites, and long-term caching for hashed assets.

## Project structure

```
public/                 Static assets (favicon, resume PDF)
src/
  components/           Section + UI components
  data/resume.js        All portfolio content in one place
  App.jsx               Page composition
  index.css             Tailwind layers + design tokens
tailwind.config.js      Colors, fonts, shadows, animations
```

## Editing content

Most text, links, skills, experience and education live in `src/data/resume.js`. Update that file to keep components untouched.

## Notes

- Contact form submissions are delivered by Formspree; no form data is stored on this site.
- Personal details such as date of birth, gender, marital status, family names and street address are intentionally excluded.

# Sai Kumar Portfolio

Modern, recruiter-focused developer portfolio built with:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```

## Project Structure

- `src/app`: app shell and page composition
- `src/components/layout`: navbar, footer, scroll progress, background effects
- `src/components/sections`: all portfolio sections
- `src/components/ui`: shared UI elements
- `src/data/portfolio-data.ts`: editable profile, skills, projects, education, experience data

## Personalization Checklist

1. Update `src/data/portfolio-data.ts` with:
   - email
   - LinkedIn
   - education
   - real work experience bullets
   - any project demo links
2. Replace resume placeholder:
   - add PDF as `public/resume.pdf`
   - update links in `src/components/sections/resume-section.tsx` from placeholder to `/resume.pdf`
3. Optional: update hero titles in `src/components/sections/hero-section.tsx`

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [Vercel](https://vercel.com/).
3. Click **Add New Project** and import the GitHub repository.
4. Keep default build settings (Next.js detected automatically).
5. Click **Deploy**.

Each push to your main branch will trigger a redeploy.

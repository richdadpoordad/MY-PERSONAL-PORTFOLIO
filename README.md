# Melese Muche — Fullstack Developer Portfolio

Clean, modern, responsive portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Online Neon PostgreSQL + Prisma**.

> **Live Demo:** `[Placeholder: Add Vercel URL once deployed]`

---

## Core Pages & Backend Functions

- **Home (`/`)**: Clean hero with availability status, portrait, featured case studies, skill overview, and closing CTA.
- **About (`/about`)**: Engineering story, Wachemo University B.S. Software Engineering education, experience timeline, and career goals.
- **Skills (`/skills`)**: Domain-grouped technologies (*Frontend*, *Backend*, *Database*, *DevOps*, *Tools*) linked directly to the projects that use them.
- **Projects (`/projects`) & Case Studies (`/projects/[slug]`)**: Search & tech/category filters, interactive architecture diagram, database design, challenges/solutions, plus live **GitHub Repository & Language integration** cached in Neon PostgreSQL.
- **Resume (`/resume` & `/api/resume`)**: Online printable resume + PDF download endpoint with download tracking in Neon PostgreSQL.
- **Services (`/services`) & Certificates (`/certificates`)**: Freelance offerings with scoped *Request a Project* form and verified certifications.
- **Contact (`/contact` & `/api/contact`)**: Zod-validated form, honeypot spam guard, IP rate limiting, Resend email delivery, and Neon PostgreSQL persistence.
- **Global**: Dark & light mode, responsive mobile drawer, EN / አማ / OM language switcher, `sitemap.xml`, `robots.txt`, custom 404/error/loading states.

---

## Connecting Online Neon PostgreSQL

1. Create a free database project at [neon.tech](https://neon.tech).
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. In your Neon dashboard -> **Connection Details**:
   - Paste the **Pooled connection** string (includes `-pooler` and `?sslmode=require`) into `DATABASE_URL`.
   - Paste the **Direct connection** string (without `-pooler`) into `DIRECT_URL`.
4. Install packages, push the schema to Neon, and seed initial data:
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```
5. Verify DB connection anytime at `GET /api/health` (`{"status":"ok","database":"connected"}`).

---

## Run & Verify Locally

```bash
npm run dev        # Start Next.js dev server at http://localhost:3000
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm test           # Vitest unit, component & API route tests
npm run build      # Prisma generate + production Next.js build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel (Root Directory: `.`).
3. Add `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SITE_URL`, and optional `RESEND_API_KEY` / `GITHUB_TOKEN` in Vercel Environment Variables.
4. Upload your PDF resume to `public/cv/Melese-Muche-CV.pdf` and update any `[Placeholder]` links in `src/lib/data/default-portfolio.ts` (or Neon `Profile`/`Project` tables).

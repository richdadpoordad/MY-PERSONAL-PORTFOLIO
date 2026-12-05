# Melese Muche — Fullstack Developer Portfolio

Clean, fast, responsive portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Online Neon PostgreSQL + Prisma**.

---

## Core Pages & Backend APIs

- **Home (`/`)**: Animated `Melese Muche` hero (`Space Grotesk` + `Inter`), rotating 3D role titles (`Software Engineer` / `Fullstack Developer`), circular 3D interactive portrait, professional highlights, and core stack links.
- **About (`/about`)**: Story, Wachemo University B.S. Software Engineering education, experience timeline, and career goals.
- **Skills (`/skills`)**: Domain-grouped skills linked directly to matching projects.
- **Projects (`/projects`) & Case Studies (`/projects/[slug]`)**: Search & tech/category filters, interactive architecture diagram, database design, challenges/solutions for:
  1. Agricultural Marketplace
  2. Berry Delivery System (`https://github.com/richdadpoordad/delivery-system`)
  3. Social Media Dashboard
  4. Pharmacy Management System
- **Resume (`/resume` & `/api/resume`)**: Online printable CV + PDF download endpoint.
- **Services (`/services`) & Certificates (`/certificates`)**: Freelance offerings with project request form and credentials.
- **Contact (`/contact` & `/api/contact`)**: Zod-validated form, honeypot spam guard, IP rate limiting, Formspree/Resend delivery, and Neon PostgreSQL persistence.

---

## Connecting Online Neon PostgreSQL

1. Create a free PostgreSQL database at [neon.tech](https://neon.tech).
2. Copy `.env.example` to `.env` and fill in your Neon **Pooled** (`DATABASE_URL`) and **Direct** (`DIRECT_URL`) strings.
3. Push the schema and seed data:
   ```bash
   npm install
   npx prisma db push
   npm run db:seed
   ```
4. Verify at `GET /api/health` (`{"status":"ok","database":"connected"}`).

---

## Deployment (Vercel + Render)

### Option A — Deploy Fullstack on Vercel (Fastest)
1. Import `richdadpoordad/MY-PERSONAL-PORTFOLIO` in [vercel.com/new](https://vercel.com/new) (`Root Directory: .`).
2. Add `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SITE_URL`, `FORMSPREE_ENDPOINT`, and `GITHUB_USERNAME` in Vercel Environment Variables.
3. Click **Deploy**. (`vercel.json` and `postinstall: prisma generate` handle the build automatically.)

### Option B — Deploy Backend on Render + Frontend on Vercel
1. **Backend on Render:** Import this repo in [dashboard.render.com](https://dashboard.render.com) as a Blueprint (`render.yaml` is pre-configured with `/api/health` health check). Add your Neon `DATABASE_URL` and `DIRECT_URL`, and set `ALLOWED_ORIGIN` to your Vercel URL (`https://your-site.vercel.app`).
2. **Frontend on Vercel:** Deploy the repo on Vercel (`Root Directory: .`) and set `NEXT_PUBLIC_API_URL` to your Render backend URL (`https://your-backend.onrender.com`).

---

## Run & Verify Locally

```bash
npm run dev        # Development server (http://localhost:3000)
npm run lint       # ESLint check
npm run typecheck  # TypeScript check
npm test           # Vitest unit, component & API tests
npm run build      # Prisma generate + optimized Next.js production build
```

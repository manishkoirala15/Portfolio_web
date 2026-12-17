# Manish Koirala — Developer Portfolio

Modern, responsive, single-page developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **next-themes**.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing Portfolio Content

All portfolio text, links, skills, projects, experience, achievements, certificates, and contact information live in one file:

- `src/data/portfolio.ts`

Update any field in `portfolioData` without modifying component code. Search for `[TO BE PROVIDED]` in `src/data/portfolio.ts` to fill in any remaining links or certificate details.

## Adding Images & CV

Place your assets in the `public/` directory using these paths:

- **Profile Photo**: `public/images/profile.jpg`
- **CV / Resume**: `public/cv/Manish_Koirala_CV.pdf`
- **Project Screenshots**: `public/images/projects/<name>.png` (e.g. `lifelink.png`, `company-assets-tracker.png`, `portfolio-website.png`)
- **Certificate Images**: `public/certificates/<name>.png` (e.g. `certificate-1.png`, `certificate-2.png`, `certificate-3.png`)

If a project or certificate image is not added yet, a gradient fallback is rendered automatically.

## Contact Form Setup

The contact form submits to `NEXT_PUBLIC_CONTACT_ENDPOINT` if defined, or falls back to the built-in `/api/contact` route (and includes a `mailto:` link fallback).

To use Formspree or a custom endpoint:

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id`.

## Deploying on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Add `NEXT_PUBLIC_CONTACT_ENDPOINT` under **Project Settings → Environment Variables** if using Formspree.
4. Click **Deploy**.

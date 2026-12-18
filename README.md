# Manish Koirala — Developer Portfolio

Modern, responsive, single-page developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, **React Icons**, and **next-themes**. Configured for **Cloudflare Pages** static export (`out/`) with a Cloudflare Pages Function at `functions/api/contact.ts`.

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

Update any field in `portfolioData` without modifying component code.

## Adding Images & CV

Place your assets in the `public/` directory:

- **Profile Photo**: `public/images/profile.jpg`
- **CV / Resume**: `public/cv/Manish_Koirala_CV.pdf`
- **Certificate Images**: `public/certificates/<name>.jpg`

## Contact Form Setup

On Cloudflare Pages, the form submits to `NEXT_PUBLIC_CONTACT_ENDPOINT` if set (e.g. Formspree), or falls back to the Cloudflare Pages Function at `functions/api/contact.ts` (`/api/contact`), plus a `mailto:` fallback link.

To use Formspree:

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id`.

## Deploying on Cloudflare Pages

1. Push this repository to GitHub.
2. In the **Cloudflare Dashboard**, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository and use these build settings:
   - **Framework preset**: `Next.js (Static HTML Export)` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. (Optional) Under **Settings → Environment variables**, add `NEXT_PUBLIC_CONTACT_ENDPOINT` if using Formspree.
5. Click **Save and Deploy**.

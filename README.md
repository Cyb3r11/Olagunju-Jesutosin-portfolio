# Jesutosin Olagunju — Developer Portfolio

A responsive dark portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons. Ready for Vercel deployment.

## Requirements
- Node.js 20.9 or newer
- npm
- Git and a GitHub account (for the recommended deployment flow)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize before publishing

1. Edit `src/data/portfolio.ts`.
2. Replace `YOUR_EMAIL@example.com` with your professional email.
3. Replace `234XXXXXXXXXX` with your WhatsApp number in international format, digits only (for example `2348012345678`).
4. Replace the GitHub and LinkedIn placeholder URLs with your real profile URLs.
5. Add your portrait as `public/profile.jpg`. Keep the filename exactly `profile-placeholder.svg` only if you want to retain the placeholder; otherwise update the `Image` source in `src/components/portfolio-site.tsx` from `/profile-placeholder.svg` to `/profile.jpg`.
6. Add your CV as `public/resume.pdf`. The Download CV button points to this file, so add it before publishing or remove that button until your CV is ready.
7. Replace project `github` and `demo` values in `src/data/portfolio.ts` with real URLs. The current page hides links while their values are `#`.
8. Verify the project descriptions, dates, results, and experience details before publishing.

## Production check

```bash
npm run build
```

## Publish on Vercel

1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com/ using GitHub.
3. Select **Add New → Project**, then import the repository.
4. Keep the detected Next.js settings and select **Deploy**.
5. Vercel will provide a public `*.vercel.app` URL. Future pushes to the connected production branch trigger new deployments.

No environment variables are required for this static portfolio starter.

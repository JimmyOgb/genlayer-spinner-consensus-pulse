# Deployment & Submission Checklist

## 1. Local verification

```bash
npm install
npm run build
npm run dev
```

Open the local URL and test the complete page.

## 2. GitHub

Create a public repository named `genlayer-spinner-consensus-pulse` and push this project:

```bash
git init
git add .
git commit -m "feat: create Consensus Pulse spinner"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace the placeholder remote with your real GitHub repository URL.

## 3. Vercel

Import the GitHub repository into Vercel.

Recommended settings:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Environment variables: none

## 4. Fresh-user test

Open the Vercel URL in a private/incognito browser window and test it as a reviewer would. Verify the animation, responsive behavior, controls, accessibility behavior, and absence of browser-console errors.

## 5. GitHub/live parity

After final changes:

```bash
git add .
git commit -m "chore: prepare final submission"
git push
```

Wait for Vercel to deploy the same commit, then test the live URL again before submitting.

# AS Local Contractor

Mobile-first marketing site for a local home services contractor. Built with React, Vite, and Tailwind CSS. Optimized for phone calls and quick estimate requests.

**Live site (after setup):** https://astridbonoan.github.io/AS-Local-Contractor.io/

## Customize your business

Edit `src/config.ts` with your phone number, service area cities, license info, and email.

## Local development

```bash
npm install
npm run dev
```

## GitHub Pages (Deploy from branch)

This repo uses **GitHub Actions** to build the site and push static files to the **`gh-pages`** branch. Configure GitHub Pages to deploy from that branch:

1. Push to `main` — the [Deploy workflow](.github/workflows/deploy.yml) runs automatically.
2. In the repo on GitHub: **Settings → Pages**
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**
4. **Branch:** `gh-pages` · **Folder:** `/ (root)`
5. Save. The site will be live at the URL above within a few minutes.

You can also run the workflow manually from the **Actions** tab.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4

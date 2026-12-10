# uxelbi.org

The website of UX Elbi (User Experience Los Baños), a UX community at UPLB.

Right now the site is a single page of links. Over the 2026-2027 sem break we're turning it into the org site, with pages for who we are, our committees, projects, events and how to join. The plan and tasks live in the [Website revamp milestone](https://github.com/uxelbi/uxelbi/milestone/1).

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How we work

- Pick an issue from the milestone and assign yourself.
- Make a branch, open a pull request into `main`, and ask for a review. Every pull request gets a Cloudflare Pages preview.
- Merging to `main` deploys to uxelbi.org.

The site is a Next.js static export (`output: "export"`) styled with Tailwind CSS.

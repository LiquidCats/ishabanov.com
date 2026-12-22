# ishabanov.com

## Development

```bash
npm install
npm run dev
```

Build the Worker and its static assets with:

```bash
npm run build
```

Nuxt generates the Worker entry point in `.output/server` and its assets in
`.output/public`.

## Content

Each blog post is a Vue page in `pages/blog`, named after its slug, that wraps
the article in `BlogArticle`. Its metadata goes at the top of `data/posts.ts`,
which feeds the home page, the blog index and the sitemap. Experience entries
live in `data/experience.ts` and projects in `data/projects.ts`.

Articles can use plain `pre > code`, `table`, and `figure` with an inline SVG. Give
a `pre` that may scroll `tabindex="0"` so keyboard users can reach it.

Colours, fonts and type sizes are defined once in `assets/css/main.css`.

Check that metadata, pages and images agree with:

```bash
npm test
```

## Cloudflare Workers

Connect this repository with Cloudflare Workers Builds and use:

- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node version: `24`

Nuxt generates the Wrangler deployment configuration during the build. Legacy
`/posts/:id` URLs are redirected by `public/_redirects`.

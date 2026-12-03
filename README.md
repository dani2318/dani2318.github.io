# dani2318.github.io

Terminal-themed portfolio and blog, built with [Astro](https://astro.build) and
published to <https://dani2318.github.io>.

## Features

- Switchable accent themes (phosphor, amber, ice), remembered between visits
- Interactive shell with history (`↑`/`↓`), `Tab` completion and `Ctrl+L`
- Press `/` to focus the shell, `Esc` to leave it
- Markdown/MDX blog with RSS feed
- Contact form delivered by email through [Web3Forms](https://web3forms.com)
- Static HTML: all content is readable without JavaScript
- Honors `prefers-reduced-motion`

## Shell commands

`help`, `whoami`, `ls`, `about`, `projects`, `stack`, `socials`, `cat <file>`,
`blog`, `cd <section>`, `open <name>`, `theme [name|color]`, `history`, `clear`

## Development

Requires the Node.js version listed in `package.json` under `engines`.

| Command           | Action                             |
| ----------------- | ---------------------------------- |
| `npm install`     | Install dependencies               |
| `npm run dev`     | Start the dev server on port 4321  |
| `npm run check`   | Type-check the project             |
| `npm run build`   | Type-check and build into `dist/`  |
| `npm run preview` | Serve the production build locally |

## Editing content

Portfolio data lives in [`src/data/portfolio.ts`](src/data/portfolio.ts); short
interface labels live in the components.
The social preview image, `public/og.png`, is static: replace it if the name or
tagline changes.

## Writing posts

Add a `.md` or `.mdx` file to `src/content/blog/`; copy `template.md` for the
frontmatter. Posts with `draft: true` appear only in `npm run dev`.

## Contact form

GitHub Pages cannot receive submissions, so the form posts to Web3Forms.

1. Request an access key at <https://web3forms.com> for the destination email.
2. Add it as a repository variable named `PUBLIC_WEB3FORMS_KEY`
   (**Settings → Secrets and variables → Actions → Variables**). For local use,
   put it in `.env`.

Without a key the form is left out of the production build.

## Layout

```text
src/
├── components/   page sections and the window frame
├── content/      blog posts
├── data/         typed content
├── layouts/      document head and metadata
├── pages/        index, blog, RSS and 404
├── scripts/      browser TypeScript (theme, shell, typer, nav, copy, contact)
└── styles/       global stylesheet
```

## Deployment

Pushing to `main` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml),
which deploys `dist/` to GitHub Pages. In the repository settings, set
**Pages → Source** to **GitHub Actions**.

## License

[GNU General Public License v3.0](LICENSE)

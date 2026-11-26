# Portfolio · Jeeyun (MJ) Song

Personal portfolio built as a small terminal: type `help`, `projects`, `github`… or click a
shortcut. Bilingual (EN / FR), light and dark themes, and a GitHub section that reads the
public GitHub API live and falls back to a local list of repositories.

**Stack:** React 19 · TypeScript · Vite · plain CSS · GitHub Pages

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
```

## Edit the content

Everything shown on the site lives in [`src/data.ts`](src/data.ts): profile, bio, projects,
experience, skills, education and languages, each in English and French. Set `linkedin` and
`cvUrl` there (put the PDF in `public/`) to enable those links.

## Terminal commands

| Command | Shows |
|---|---|
| `me` / `moi` | About me and languages |
| `internship` / `stage` | What I am looking for, from when |
| `experience`, `projects`, `skills`, `education` | The usual |
| `github` | Live repositories from the GitHub API |
| `contact`, `cv` | How to reach me |
| `theme`, `fr`, `en`, `clear` | Toggle theme, language, close the panel |

Keyboard: `/` focuses the prompt, `Tab` completes, `↑ ↓` browse history, `Esc` closes.
Each section has its own link (`#projects`, `#github`…).

## Deploy

Push to `main`: the workflow in `.github/workflows/deploy.yml` builds and publishes to GitHub
Pages (Settings → Pages → Source: GitHub Actions). For `https://00010856.github.io/`, name the
repository `00010856.github.io`; any other name serves it under `/<repo-name>/`, which works
too because the build uses relative paths.

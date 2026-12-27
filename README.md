# Anil Kumar Senapati — Portfolio

A static, multi-page portfolio for embedded systems, IoT, Edge AI, SDR, and data visualization projects. The eleven portfolio entries cover the fourteen public repositories on the profile; the safety helmet's dashboard, model, and server repositories are grouped as one project.

## Pages

- `index.html` — home and featured projects
- `projects.html` — filterable project gallery
- `project.html?id=...` — project detail pages
- `about.html` — background and focus areas
- `contact.html` — public social and code links

## View locally

Open `index.html` in a browser. Project photos and diagrams load from the public GitHub repositories, so those images need an internet connection.

## Add a profile photo

Place a portrait image at `assets/anil-portrait.jpg`. JPG, PNG, and WebP are suitable. The home page shows the AS placeholder until that file is present.

## Publish with GitHub Pages

The workflow in `.github/workflows/deploy.yml` deploys the static files whenever changes reach the repository's `main` branch. Add these files to a GitHub repository, then set **Settings → Pages → Build and deployment → GitHub Actions**. The deployment URL will appear in the workflow run.

For the short profile URL `https://anilsenapati964-rgb.github.io/`, the repository must be named `anilsenapati964-rgb.github.io`. A differently named repository gets a project URL under the account's Pages domain.

# Learning

Source for **https://indra-pr.github.io/learning/**, a home for workshops, labs and study material.
Each top-level folder is one item, served at `https://indra-pr.github.io/learning/<folder>/`.

| Folder | Live URL | Type |
|---|---|---|
| [`msft-security-workshop/`](msft-security-workshop/) | https://indra-pr.github.io/learning/msft-security-workshop/ | MkDocs (Material) site |
| [`msft-security-artex/`](msft-security-artex/) | https://indra-pr.github.io/learning/msft-security-artex/ | Static HTML app (no build step) |
| [`msft-security-m365-copilot/`](msft-security-m365-copilot/) | https://indra-pr.github.io/learning/msft-security-m365-copilot/ | Static HTML app (no build step) |
| [`msft-security-cloud/`](msft-security-cloud/) | https://indra-pr.github.io/learning/msft-security-cloud/ | Static HTML app (no build step) |
| [`msft-security-knox/`](msft-security-knox/) | https://indra-pr.github.io/learning/msft-security-knox/ | Static HTML app (no build step) |
| [`msft-security-agents/`](msft-security-agents/) | https://indra-pr.github.io/learning/msft-security-agents/ | Static HTML app (no build step) |

`msft-security-workshop/` was moved here from the `indra-pr/msft-security-workshop` repo with its full commit history.

## How publishing works

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `main` and deploys to GitHub Pages
(**Settings → Pages → Source** = **GitHub Actions**):

1. A top-level folder that contains an `mkdocs.yml` is built with `mkdocs build --strict` (dependencies from that
   folder's `requirements.txt`) into `/<folder>/`. Any broken link or missing nav target fails the build.
2. Any other top-level folder is published as-is, so a plain HTML app only needs an `index.html`.
3. Root files ([`index.html`](index.html) landing page, [`404.html`](404.html)) are published as-is. This README is not published.

## Add something new

1. Create a top-level folder named the way it should appear in the URL, for example `my-new-thing/`.
2. Put either static files (with an `index.html`) or an MkDocs project in it. For MkDocs, set
   `site_url: https://indra-pr.github.io/learning/my-new-thing/` in its `mkdocs.yml`.
3. Add a card for it in [`index.html`](index.html) and a row in the table above.
4. Push to `main`. The site is live about a minute later.

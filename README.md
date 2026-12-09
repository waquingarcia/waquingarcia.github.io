# waquingarcia.com portfolio

Clean repo source for Waquin Garcia's portfolio. No embedded-image HTML. Images live in organized folders and are referenced by path.

## Structure

- `index.html` page markup
- `assets/css/styles.css` styles
- `assets/js/main.js` interactions
- `assets/data/projects.js` project and category data, hero tiles
- `assets/images/hero/` hero ring tiles
- `assets/images/clients/` client lockups, `clients/logos/` all logo files
- `assets/images/work/` featured work images
- `assets/images/archive/<project>/` all archive project images, kebab-case names
- `assets/images/featured/`, `print/`, `tshirts/`, `portraits/`, `about/`
- `assets/fonts/` Cal Sans woff2 plus OFL license
- `assets-manifest.md` every source image mapped to repo path, project, story source, used or stored, plus excluded sensitive originals

## Local preview

```bash
cd ~/workspace/portfolio/waquingarcia-site
python3 -m http.server 8097
```

Open http://localhost:8097/

## Adding a project later

1. Put optimized images in `assets/images/archive/<project-slug>/` with kebab-case names.
2. Add one entry to `assets/data/projects.js` with slug, title, categories, description, images.
3. Add rows to `assets-manifest.md`.
4. Preview locally, check image paths, then push.

## GitHub Pages deploy

Repo: `waquingarcia/waquingarcia.github.io`, branch `main`, root folder, custom domain `waquingarcia.com`.

Upload or push the contents of this folder to the repo root, keeping the folder structure. Do not upload only index.html. After commit, GitHub Pages builds and waquingarcia.com updates. Turn on Enforce HTTPS in Settings, Pages, if available.

Sensitive originals are not in this repo. See the excluded list in `assets-manifest.md`.

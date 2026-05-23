# COSOB CONSULTING — marketing site

Multi-page React (Vite + **React Router**) site for **COSOB CONSULTING**, reflecting **`COSOB CONSULTING_PROFILE_V1.docx`** and the logo in `public/logo.png`.

## Routes

| Path | Page |
|------|------|
| `/` | Home — hero, learn more, **Latest** updates, partnerships strip |
| `/who-we-are` | Mandate story, vision/mission/objectives, context, values, differentiation, partnerships |
| `/our-work` | Service portfolio, consulting model tiers, market gaps, geography, governance |
| `/insights` | Perspectives articles (editable list) |
| `/contact` | Contact details per profile (mail / phone placeholder / web) |

Unknown paths redirect to `/`.

### Static hosting

SPA: configure fallback to `index.html` for deep links ([Vite static deploy guide](https://vite.dev/guide/static-deploy.html)).

## Assets

- **Logo:** `public/logo.png`.
- **`public/images/`:** Unsplash placeholders; swap and update `src/constants/images.js` as needed.

## Theme & nav

Light default + header **dark-mode** toggle (`cosob-theme` in `localStorage`). Links: `src/navigation.js`.

**Latest (home):** edit `LATEST_ITEMS` in `src/content/siteCopy.js`. **Insights:** edit `INSIGHT_ARTICLES` in the same file.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Git on Windows (`Recv failure: Connection was reset`)

If `git fetch` / `git push` to GitHub fails with **connection reset** over HTTPS (common with HTTP/2 + some networks), configure **Git for this repo only**:

```powershell
git config --local http.version HTTP/1.1
git config --local http.postBuffer 524288000
```

If problems persist, switch the remote to **SSH** (requires a [GitHub SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)):  
`git remote set-url origin git@github.com:damaltech/cosob-consulting.git`.

## Official copy source

Marketing copy is distilled from **`COSOB CONSULTING_PROFILE_V1.docx`** (vision, mission, strategic objectives, service portfolio, consulting model, market gaps/partner ecosystem, geography, governance, contact block). Replace the **phone** placeholder (+252 XXX…) when confirmed.

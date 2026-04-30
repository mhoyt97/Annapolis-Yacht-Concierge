# Annapolis Yacht Concierge

A static marketing website for Annapolis Yacht Concierge, organized for clean GitHub version control and GitHub Pages deployment.

## Structure

```
annapolis-yacht-concierge/
├── index.html
├── pages/
│   ├── about.html
│   ├── services.html
│   ├── membership.html
│   ├── portfolio.html
│   ├── contact.html
│   ├── service-paint-restoration.html
│   ├── service-woodworking.html
│   ├── service-fiberglass.html
│   ├── service-detailing.html
│   └── service-concierge.html
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── pages.css
│   ├── js/
│   │   └── main.js
│   └── images/
├── README.md
└── .gitignore
```

## What was cleaned up

- Moved non-home pages into a dedicated `pages/` folder
- Moved CSS and JavaScript into `assets/`
- Localized image assets into `assets/images/` for portability
- Fixed internal links so the site works in a GitHub repo structure
- Removed preview-only scripts from the recovered files
- Converted the protected email link into a normal `mailto:` link

## Run locally

Because this is a static site, you can preview it with any simple local server.

### Python

```bash
python3 -m http.server 8000
```

Then open: `http://localhost:8000`

## Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload all files in this project to the repository root
3. In GitHub, open **Settings → Pages**
4. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Save, then wait for GitHub Pages to publish

## Main entry points

- Home: `index.html`
- About: `pages/about.html`
- Services: `pages/services.html`
- Contact: `pages/contact.html`

## Notes

- Google Fonts and Font Awesome are still loaded from their public CDNs
- All site images used by the recovered project are stored locally in `assets/images/`
- The JavaScript includes navigation, animations, portfolio filtering, counters, and form UX behavior

# Avevor GitHub Pages upload folder

Upload the contents of this folder to your GitHub repository root.

Required files:

- `index.html`
- `api-live-panel.js`
- `astr-logo.png`
- `astr-mark-metallic.png`
- `assets/index-DFo4Q_be.js`
- `assets/index-alxrsqUU.css`

GitHub Pages setup:

1. Open your GitHub repository.
2. Upload all files and folders from this folder.
3. Go to Settings → Pages.
4. Set source to `Deploy from a branch`.
5. Choose the `main` branch and `/root`.
6. Save.

Important API note:

GitHub Pages is static hosting. It can display the Avevor prototype, but it cannot run the Node API server from `server/index.mjs`.

The `Live API` button is included for the local/API-backed demo. On GitHub Pages, it may show the API as unavailable unless you deploy the backend separately and point the frontend to that backend.

For a fully API-backed online demo, deploy the full project to a Node-capable host such as Render, Railway, Fly.io, Vercel server functions, or another approved backend provider.

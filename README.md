# BAQI'S PROJECTS

A personal project website that features [RepoAtlas](https://github.com/Abdelbagii/RepoAtlas), [PageWatch](https://github.com/Abdelbagii/PageWatch), [Document AI](https://github.com/Abdelbagii/Context-Aware-Document-AI-RAG-System-), and [Shelfspace](https://github.com/Abdelbagii/Shelfspace), plus a searchable catalog of all public GitHub repositories.

**Live site:** <https://abdelbagii.github.io/baqis-projects/>

## Preview locally

Open `index.html` in your browser, or serve this folder from PowerShell:

```powershell
python -m http.server 8000
```

Then visit <http://127.0.0.1:8000>.

## Customize it

- Edit the introduction and About text in `index.html` so they sound like you.
- Change project descriptions and links as your work grows.
- Edit colors and layout in `style.css`.

The catalog loads a local snapshot from `projects.json`, then refreshes from GitHub's public API when available. Private repositories are never shown. New public repositories appear automatically when the API is available; the snapshot keeps the page useful if GitHub's API is temporarily unavailable.

Run the catalog tests with `npm test` (Node.js 18 or newer). No package installation is needed.

## Update the live site

GitHub Pages publishes this site from the `main` branch root. After editing the files, commit and push to `main`; GitHub will rebuild the site. There is no local build step.

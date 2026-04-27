# CorpU

A minimal browser-only corporate-learning demo. No build step, no server required.

## Run it

Open `index.html` directly in a browser, or serve the directory with any static
server, for example:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

- `index.html` — markup and entry point
- `styles.css` — styles, with light/dark support
- `app.js` — course list, persisted to `localStorage`

# Creative Coding

A growing collection of [three.js](https://threejs.org) sketches and experiments. **One folder per project**, with a portal landing page that lists every sketch as a card.

## Run

The portal reads `projects.json` over HTTP, so serve the folder (don't open `index.html` from `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Click any card to launch that project.

## Structure

```
.
├── index.html          # portal — card gallery
├── projects.json       # project manifest
└── 001-rotating-knot/  # one folder per project
    ├── index.html
    ├── main.js
    └── README.md
```

## Add a project

1. Create a numbered folder (e.g. `002-my-sketch/`) containing its own `index.html`.
2. Add an entry to `projects.json` — `id` must match the folder name:

```json
{
  "id": "002-my-sketch",
  "title": "My Sketch",
  "description": "One-line description.",
  "tags": ["three.js", "shaders"],
  "accent": "#ff7ab2",
  "date": "2026-06-28"
}
```

The card (color, thumbnail, tags) is generated automatically.

## Tech

No build step — projects load three.js via an ESM import map from a CDN.

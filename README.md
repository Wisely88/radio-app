# 3/4梦想电台 · Wisely's Dream FM (`radio-app`)

> Project classification: **Personal / Experiment** (static PWA hosted on GitHub Pages for live radio, audiobooks, and podcasts).

## Overview

A zero-build static Progressive Web App (PWA) supporting:
- **Live Radio**: Multi-stream playback (direct audio & on-demand `hls.js` with SRI verification) and daily source health status (`station-health.json`).
- **Audiobooks & Podcasts**: Catalog browsing, resume playback, play queue, and health status (`audio-source-health.json`).
- **Offline App Shell**: Service Worker (`sw.js`) + `manifest.webmanifest`.

## Repository Layout

- `index.html`: Main entry document, player shell, and live radio runtime.
- `sw.js` / `manifest.webmanifest`: PWA offline shell and install metadata.
- `scripts/`: Modular JS features (`on-demand*.js`, `multimode.js`, `play-queue.js`, `ipod-mobile.js`, `scene-entry-fix.js`) and Python health/catalog scripts (`check_pages_static.py`, `check_stations.py`, `check_audio_sources.py`, `update_audio_catalogs.py`).
- `styles/`: Modular stylesheets layered on top of the base design tokens.
- `data/`: Catalog and feed definitions (`audiobooks.json`, `podcasts.json`, `*_feeds.json`, `catalog-version.json`).

## Local Preview & Verification

```bash
# Serve locally
python3 -m http.server 8080

# Static contract gate
python3 scripts/check_pages_static.py

# Syntax validation
node --check sw.js && for f in scripts/*.js; do node --check "$f"; done
python3 -m py_compile scripts/*.py
```

## License

MIT License. See [LICENSE](./LICENSE).

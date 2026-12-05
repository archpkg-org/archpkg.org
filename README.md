# archpkg.org

Website of [archpkg.org](https://archpkg.org/), served by GitHub Pages from
this branch as plain static files (no build step).

- `index.html`, `style.css`, `favicon.svg`: the page
- `archpkg-logo.svg`, `archpkg-logo-{32,64,128,256,512}.png`: the logo;
  `apple-touch-icon.png` is the same without rounded corners (phones round it)
- `status.js`: the live status table, read from
  `https://delta.archpkg.org/index.json` (served with
  `Access-Control-Allow-Origin: *` for this)

The project itself: [pacdelta](https://github.com/hjalves/pacdelta).
Preview locally with `python3 -m http.server` in this directory.

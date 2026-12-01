# GeoStitch project page

Static page for *GeoStitch: One Geometry to Stitch Them All*, served by GitHub Pages at https://geostitch.github.io/.

- `index.html` – the page; links to the paper, arXiv and code are marked "soon" until they exist (search for `is-soon`).
- `static/css/style.css`, `static/js/site.js` – styles and the interactive viewers (viewpoint slider, SGCF step by step,
  priors vs. GeoStitch slider, image and video comparisons, results chart).
- `static/js/*.js` data files, generated, not edited by hand:
  - `data.js` – Tables 1 and 2 of the paper (from the LaTeX source);
  - `viewpoints.js`, `stages.js` – the real pairs of the viewpoint slider and of the step-by-step viewer, with their numbers;
  - `examples.js` – the UDIS-D and zero-shot examples cut from the paper's figures;
  - `videos.js` – the StabStitch-D and multi-camera comparison videos.
- `static/images`, `static/videos` – figures, per-example pictures and result videos.

No build step: open `index.html` through any static file server, e.g. `python -m http.server`.

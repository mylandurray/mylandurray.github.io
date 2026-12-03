# mylandurray.github.io

The homepage for my print-production tools: <https://mylandurray.github.io/>.

There's no build step — plain static HTML and JS:

- `tools.js` — shared catalog of web apps (`APPS`) and desktop downloads (`DOWNLOADS`). Each web app is served from its own repo's Pages site at `/<repo>/`, and desktop installers are read from GitHub Releases on the public `downloads` repo (showing "Not published yet" until a release exists).
- `index.html` — conventional dashboard view with search, category filters, direct launch/download actions, and detail/preview modals.
- `stockroom.html` — the original 3D stock-room layout (CSS 3D at a 3/4 angle, dithered 20-colour palette textures painted by `paintTextures()`), linked from the dashboard.

Push to `main` and GitHub Pages republishes the site.

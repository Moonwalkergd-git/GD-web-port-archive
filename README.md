# GD Archive

Static site, no build step. Upload this folder to GitHub Pages / Cloudflare Pages / Netlify.

- `index.html`, `style.css`, `app.js` are the site.
- `data.js` holds every line, patch number and patch note. Edit it to rename or reorder.
- `builds/` holds the 26 unique builds under clean names.
- `tools/build.py` regenerates `builds/` and `data.js` from the original archive:
  `python3 tools/build.py path/to/original-html-files`

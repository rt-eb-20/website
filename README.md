# theuerkauf.me

Source of [theuerkauf.me](https://theuerkauf.me/). Plain HTML and one
stylesheet, no build step. GitHub Pages serves the `main` branch.

## Files

| Path | Content |
|------|---------|
| `index.html`, `about.html`, `research.html`, `teaching.html`, `services.html`, `contact.html` | Main pages |
| `beratung.html` | German version of the services page |
| `blog.html`, `posts/` | Blog index and posts |
| `p/<slug>/` | Poster and paper pages with permanent short links |
| `impressum.html`, `datenschutz.html` | Legal notice and privacy policy |
| `404.html` | Not-found page (absolute paths, because GitHub serves it under any URL) |
| `style.css` | Shared styles, light and dark |
| `analytics.js` | GoatCounter page views, no cookies |
| `sitemap.xml`, `robots.txt`, `site.webmanifest`, `favicon.svg`, `apple-touch-icon.png` | Metadata and icons |
| `images/` | Portrait |
| `tools/poster_tool.py` | Local helper for QR codes and preview images in `p/` |

## Changing pages

- The navigation is repeated in each page's `<header>`. A new page needs a link
  in every menu.
- Every page loads `<script src="/analytics.js" defer></script>` before `</head>`.
- New pages go into `sitemap.xml`; when a page changes, update its `lastmod`.
- If the site starts using other services (web fonts, forms, embeds), extend
  `datenschutz.html` accordingly.

## Posters and papers (`p/`)

Each poster or working paper has its own folder under `p/` with a short,
permanent URL, e.g. `https://theuerkauf.me/p/web26/`. The URL is in the QR code
on the printed poster, so a folder must never be renamed or deleted once the
poster is out. Replace the files inside it instead.

```
p/web26/
  index.html                    the page: title, abstract, downloads, citation
  theuerkauf-web26-poster.pdf   poster
  theuerkauf-web26-paper.pdf    paper
  poster.webp                   preview on the page          ┐
  poster-thumb.webp             thumbnail on research.html   ├ made by tools/poster_tool.py
  og.jpg                        link preview (LinkedIn etc.) ┘
  qr.svg / qr.png               QR code for print / slides (made by tools/poster_tool.py)
```

Setup for the helper: `python -m pip install segno pymupdf pillow`

**Update a poster or paper** (the QR code stays the same):
1. Export the poster from PowerPoint as PDF and save it over
   `p/web26/theuerkauf-web26-poster.pdf` (paper: `theuerkauf-web26-paper.pdf`).
2. Run `python tools/poster_tool.py images web26` (not needed for a paper-only change).
3. In `p/web26/index.html`, change the "Last updated" date (marked `UPDATE`) and
   `dateModified` in the JSON-LD; on the card in `research.html`, change "updated …".
4. Commit and push. GitHub Pages publishes the change within a minute or so.

**Add a new one:**
1. Pick a short slug (`<conference><yy>`, e.g. `amcis27`) and copy `p/web26/` to `p/<slug>/`.
2. Replace the PDFs, then run `python tools/poster_tool.py images <slug>` and
   `python tools/poster_tool.py qr <slug>`.
3. Edit the texts in `p/<slug>/index.html` (including canonical/og URLs and the
   JSON-LD), add a card to "Posters & papers" in `research.html` and the URL to `sitemap.xml`.
4. Place `qr.svg` on the poster with its white margin. Scan distance is roughly
   10 × the code's width: 7 cm works from ~70 cm, for 1–1.5 m use 10–15 cm.
   Test with two phones before printing.

## Local preview

```
python -m http.server 8000
```

Then open http://localhost:8000. Links to `p/<slug>/` folders only work through
the server, not when opening the files directly.

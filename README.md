# harishmanderna.com

Multi-page static site for Harish Manderna: plain HTML, CSS and vanilla JS. GitHub Pages ready (custom domain via CNAME).

## Pages
`/` Home (Manchester hero video), `/services.html`, `/about.html`, `/book.html`, plus `/legal.html` and `/404.html`, `sitemap.xml`, `robots.txt`.

## Theme
Light and dark follow the visitor's system setting (`prefers-color-scheme`). There is no manual theme toggle.

## Video
Each main page has a distinct real filmed hero loop under `assets/video/`. `js/main.js` loads video only at 768 px and wider, without prefers-reduced-motion or Save-Data, and pauses it off-screen or in hidden tabs. Credits in CREDITS.md.

## Local preview
    python3 -m http.server 8080 --bind 127.0.0.1

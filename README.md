# lilanpei.github.io

Source of Lanpei Li's academic homepage: **<https://lilanpei.github.io/>**

The site is plain HTML and CSS, published by GitHub Pages straight from the `master` branch. There is no build step, framework or dependency to install: edit a file, push, and the site updates within a minute or two.

## Repository layout

| Path | What it is |
| --- | --- |
| `index.html` | The English page: bio, news, research, publications, experience, education and activities. |
| `zh/index.html` | The Chinese page, with the same sections. It links to assets with `../` paths. |
| `assets/css/style.css` | All styling, including the mobile layout. The site uses a light theme only. |
| `assets/js/main.js` | Highlights the current section in the menu, and keeps you on the same section when switching language. |
| `assets/cv/Lanpei_Li_CV.pdf` | The downloadable CV, linked from both pages. |
| `assets/icons.svg` | Icon sprite ([Font Awesome Free](https://fontawesome.com/), CC BY 4.0). |
| `assets/profile.JPG`, `assets/favicon.svg` | Profile photo and browser-tab icon. |
| `404.html` | The "page not found" page. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, without Jekyll. |

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> for the English page and <http://localhost:8000/zh/> for the Chinese page. Before pushing, check both at desktop width and at phone width (for example with your browser's device toolbar).

## Common updates

Keep the two pages in step: every change to `index.html` needs a matching change to `zh/index.html`.

### Add a news item

Add an `<li>` at the top of `<ul class="news">`, newest first. Dates are written `Dec 2026` on the English page and `2026.12` on the Chinese page.

```html
<li><time>Dec 2026</time><span><a href="#pub-iclr27">“Paper title”</a> accepted at ICLR 2027.</span></li>
```

### Add a publication

Add an entry under the right `<h3 class="year">` heading in the Publications section (create the heading if the year is new). Give it a unique `id` of the form `pub-<venue><yy>`, so that news items and research themes can link to it.

```html
<li class="pub" id="pub-iclr27">
  <span class="venue">ICLR</span>
  <div>
    <p class="pub-title">Paper title</p>
    <p class="pub-authors">X. Li, <b>L. Li</b>, M. Coppola</p>
    <p class="pub-venue"><em>Full conference or journal name (ICLR)</em>, to appear.</p>
    <p class="pub-links"><a href="https://arxiv.org/abs/XXXX.XXXXX">arXiv</a> <a href="https://github.com/...">Code</a></p>
  </div>
</li>
```

Leave out the `pub-links` line until there is something to link. If the paper belongs to one of the research themes, also add it to that theme's `Papers:` line (`<p class="related">`).

### Update the CV

Replace `assets/cv/Lanpei_Li_CV.pdf` with the new PDF, keeping the same file name so that existing links keep working. The PDF is compiled from a LaTeX source that is kept outside this repository; `.tex` files are git-ignored, so only the PDF is published.

### Before you push

- Update the footer date (`Last updated …` / `最后更新：…`) on both pages.
- Check that every `#pub-…` link points to an existing entry.

## Publish

Commit and push to `master`. GitHub Pages rebuilds the site automatically; you can follow each deployment under the repository's **Deployments** section.

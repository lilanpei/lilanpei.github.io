# lilanpei.github.io

Source of Lanpei Li's academic homepage: **<https://lilanpei.github.io/>**

A one-page academic website in English and Chinese, written in plain HTML and CSS and published by GitHub Pages straight from the `master` branch. There is no build step, framework or dependency to install: edit a file, push, and the site updates within a minute or two.

This README is for whoever maintains the site next, and for anyone who wants to build a similar one.

## Features

- **Two languages.** English (`/`) and Chinese (`/zh/`), with an EN/中文 switch that keeps the reader on the same section.
- **Works on any screen.** The layout adapts from desktop down to phone width.
- **Linked publications.** Every paper has a stable anchor (`#pub-iclr27`), so news items and research themes can link straight to it.
- **Downloadable CV** as a PDF, linked from the menu and the contact links.
- **Search and sharing metadata:** page description, Open Graph tags with a preview image for shared links, language alternates and, on the English page, a schema.org `Person` record.
- **Light theme only, small and fast:** one stylesheet, about 60 lines of JavaScript and an SVG icon sprite.

## Repository layout

| Path | What it is |
| --- | --- |
| `index.html` | The English page: bio, news, research, publications, experience, education and activities. |
| `zh/index.html` | The Chinese page, with the same sections. It links to assets with `../` paths. |
| `assets/css/style.css` | All styling, including the mobile layout. Colors and fonts are set at the top. |
| `assets/js/main.js` | Highlights the current section in the menu, keeps the section when switching language, and keeps direct links (`#pub-…`) in place while the web fonts load. |
| `assets/cv/Lanpei_Li_CV.pdf` | The downloadable CV, linked from both pages. |
| `assets/icons.svg` | Icon sprite ([Font Awesome Free](https://fontawesome.com/), CC BY 4.0). |
| `assets/profile.JPG`, `assets/favicon.svg` | Profile photo and browser-tab icon. |
| `assets/profile-preview.jpg` | Square crop of the photo, shown when a link to the site is shared (`og:image`). |
| `404.html` | The "page not found" page. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, without Jekyll. |

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> for the English page and <http://localhost:8000/zh/> for the Chinese page. Before pushing, check both at desktop width and at phone width (for example with your browser's device toolbar).

## Updating the content

Keep the two pages in step: every change to `index.html` needs a matching change to `zh/index.html`.

### Add a news item

Add an `<li>` to `<ul class="news">`, keeping the list newest first. Dates are shown as `Dec 2026` on the English page and `2026.12` on the Chinese page; in both, the `datetime` attribute holds the same month as `2026-12`.

```html
<li><time datetime="2026-12">Dec 2026</time><span><a href="#pub-iclr27">“Paper title”</a> accepted at ICLR 2027.</span></li>
```

### Add a publication

Add an entry to the `<ol class="pubs">` list under the right `<h3 class="year">` heading in the Publications section. For a new year, add both the heading and an empty list above the previous year. Give the entry a unique `id` of the form `pub-<venue><yy>`, so that news items and research themes can link to it; if two papers share a venue and year, add a short suffix (`pub-frame26-bench`, `pub-frame26-llm`).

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

On the Chinese page, copy the entry unchanged (titles and venues stay in English), but translate two link labels: `Code` becomes `代码` and `Preprint` becomes `预印本`. `DOI`, `arXiv` and `PDF` stay as they are.

### Update the CV

Replace `assets/cv/Lanpei_Li_CV.pdf` with the new PDF, keeping the same file name so that existing links keep working. The PDF is compiled from a LaTeX source that is kept outside this repository; `.tex` files are git-ignored, so only the PDF is published.

### Before you push

- Update the footer date (`Last updated …` / `最后更新：…`) on both pages.
- Check that every `#pub-…` link points to an existing entry.

## Making your own site from this one

The text, photo and CV are personal, so replace all of them with your own.

1. **Create the repository.** Name it `<your-username>.github.io` and copy these files into it.
2. **Turn on GitHub Pages.** In **Settings → Pages**, choose **Deploy from a branch**, then your default branch and the `/ (root)` folder. The site appears at `https://<your-username>.github.io/`.
3. **Replace the content in `index.html` and `zh/index.html`.**
   - The `<head>`: title, description, canonical and language-alternate URLs, Open Graph tags (including the `og:image` URL, size and alt text), and, on the English page, the JSON-LD `Person` record (name, email, profile links).
   - The header and hero: name, photo, contact links, and the CV link.
   - The sections and the footer.
4. **Swap the files in `assets/`:** your photo, its square preview crop, CV PDF and favicon.
5. **Restyle if you like.** Colors are CSS variables at the top of `style.css` (`--accent`, `--link`, `--bg`, …). Fonts come from Google Fonts, linked in each page's `<head>` so that they never hold up the page. Each address appears twice there (the second is for browsers without JavaScript), so change both.
6. **One language only?** Delete the `zh/` folder, remove the `lang-switch` block from the header, and remove the `hreflang` links from the `<head>`. The script needs no change.
7. **Icons.** The sprite provides `i-email`, `i-scholar`, `i-github`, `i-orcid`, `i-linkedin`, `i-cv`, `i-location` and `i-external`:

   ```html
   <svg class="i" aria-hidden="true"><use href="assets/icons.svg#i-github"/></svg>
   ```

   To add one, copy an icon's SVG path from Font Awesome Free into a new `<symbol>` in `assets/icons.svg`, and keep the license note at the top of the file.

`404.html` uses root-absolute paths such as `/assets/css/style.css`, which assumes the site is served from the domain root, as a `<username>.github.io` repository is. If you publish it as a project site under `/<repo>/` instead, update those paths.

## Publish

Commit and push to `master` (in your own copy, the branch you chose in step 2). GitHub Pages rebuilds the site automatically; you can follow each deployment under the repository's **Deployments** section.

## License

The code (HTML structure, CSS and JavaScript) is released under the [MIT License](LICENSE). The license does not cover the personal content: the text, photo and CV are © Lanpei Li, all rights reserved. The icons in `assets/icons.svg` are from Font Awesome Free and are licensed under [CC BY 4.0](https://fontawesome.com/license/free).

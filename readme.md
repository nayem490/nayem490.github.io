# Developer portfolio

Static site: HTML5, Tailwind CSS v4 and vanilla JavaScript. No runtime dependencies.

## Run it
Open `index.html`. The compiled stylesheet is included.

To change styles (Node 20+):

    npm install
    npm run dev     # rebuild while editing
    npm run build   # minified build before deploying

Run a build after adding any new Tailwind class to `index.html`.

## Fill in your details
| What | Where |
|---|---|
| Name | Replace every `Your Name` in `index.html` (title, meta, nav, hero, footer) |
| Email, GitHub, LinkedIn, resume, project links | `LINKS` at the top of `js/main.js` |
| Resume file | `assets/documents/resume.pdf`, then set `LINKS.resume` |
| Project text | Search `placeholder-text` in `index.html`; remove that span's class once filled |
| Project screenshots | Replace `assets/images/<project>.svg` (16:10) and update the `alt` text |
| Social preview | `assets/images/og-image.png` still says "Your Name"; replace it and use an absolute URL in `og:image` |

Empty links show as dashed, non-clickable controls, so nothing points nowhere.
Check the About text and the availability badge: they are drafts written in your voice.

## Structure
    index.html          Page markup, one block per section, inline SVG icon sprite
    css/input.css       Design tokens (@theme) and reusable components
    css/output.css      Compiled; do not edit
    js/main.js          Links, mobile menu, active nav, hero trace, scroll reveal
    assets/             Fonts, images, icons, documents

## Design system
- Colours: paper `#f4f6f9`, ink `#0c1426`, primary `#2747d9`, signal `#6fe3c4` (dark surfaces)
- Type: Bricolage Grotesque (headings), Instrument Sans (body), JetBrains Mono (code only)
- Layout: `.container-page` (max 72rem), `.section`, `.section-head`
- Components: `.btn`, `.card`, `.icon`, `.icon-btn`, `.nav-link`
- Radius: 0.5rem controls, 0.875rem cards

## Credits
Brand icons from Simple Icons (CC0; logos remain their owners' trademarks).
Fonts are under the SIL Open Font License (see `assets/fonts/`).

# Developer portfolio

React, TypeScript, Vite, Tailwind CSS v4, Framer Motion and Lucide React.

## Run it (Node 22+)
    npm install
    npm run dev       # local development
    npm run build     # type-check and build into dist/
    npm run preview   # serve the production build

Deploy the `dist/` folder. It uses relative paths, so a subfolder (GitHub Pages) works.

## Fill in your details
| What | Where |
|---|---|
| Name, headline, availability, email, profiles, resume, domain | `src/data/site.ts` |
| Project text and links | `src/data/projects.ts` |
| Project screenshots | Put 16:10 images in `public/images/`, update `image` in `projects.ts` |
| Other copy | `src/data/`; section intros are in `src/sections/` |
| Social preview | Replace `public/images/og-image.png` (still says "Your Name") |

Empty links render as dashed, non-clickable controls.

## Structure
    src/
      components/ui/       Icon, ActionLink, Card, SectionHeading, Reveal
      components/layout/   Header, NavLinks, MobileMenu, Section, Footer
      sections/            One component per page section, plus its parts
      hooks/               Active section, dismissable menu, step sequence
      lib/                 Class names, shared motion variants
      data/                All content
      styles/index.css     Design tokens and component classes

## Motion
Shared timing and variants live in `src/lib/motion.ts`. With reduced motion
enabled, entrances are skipped and the hero trace shows complete.

## Note on SEO
Title, description and Open Graph tags are written into the HTML at build time.
The page body is rendered in the browser; if search ranking matters a lot,
add prerendering.

## Credits
Logo paths from Simple Icons (CC0; marks belong to their owners). Fonts: SIL OFL.

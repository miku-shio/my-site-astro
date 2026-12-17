# Miku — Personal Website

My personal website and portfolio: who I am, what I've worked on, and what I've written.

**Live site:** https://miku-site.vercel.app/

## About

I'm a web developer based in Osaka, Japan, with around six years of experience in web development. This site is where I share my experience as a developer and a bit about who I am outside of work.

It's built to be simple, fast and accessible: content is static HTML, the pages work without JavaScript, and the one scroll-linked animation is turned off for visitors who prefer reduced motion.

## Pages

| Route         | Content                                                         |
| ------------- | --------------------------------------------------------------- |
| `/`           | Hero with a scroll-linked landscape photo, short intro, Writing |
| `/about`      | Personal introduction, interests, places visited, travel photos |
| `/experience` | Skills, certification and career history                        |

## Tech stack

- [Astro](https://astro.build/) (static output)
- React (for a small number of components, rendered to static HTML)
- SCSS
- [GSAP](https://gsap.com/) ScrollTrigger for the photo animation on Home
- Designed in Figma
- Deployed on [Vercel](https://vercel.com/)

## Getting started

Requires Node.js 22.23.4 or later.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:4321.

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the local dev server             |
| `npm run build`   | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally   |

## Project structure

```text
src/
├── assets/images/   # Logo, landscape and travel photos
├── components/      # Header, Footer, MainVisual (hero), Button, ...
├── data/            # Articles and experience as typed data
├── layouts/         # Base page layout and content width wrappers
├── pages/           # index, about, experience, 404
└── styles/          # Global styles, design tokens and mixins
```

To add an article or update the career history, edit `src/data/articles.ts` or `src/data/experience.ts`; the pages render from that data.

## Contact

- X: [@miku_starfall](https://x.com/miku_starfall)
- LinkedIn: [Miku Higashio](https://www.linkedin.com/in/miku-higashio-b00463240/)
- GitHub: [@miku-shio](https://github.com/miku-shio)

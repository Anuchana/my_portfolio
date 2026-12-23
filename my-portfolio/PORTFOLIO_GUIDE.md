# Portfolio Build Guide

Next.js (App Router), TypeScript, Tailwind CSS. No CMS and no database: content lives in the repo.

## 1. Structure

```
src/
  app/            layout.tsx, page.tsx, globals.css, sitemap.ts, robots.ts
  components/
    sections/     Hero, About, Projects, Experience, Education
    ui/           Button, Card, SectionHeading
  content/        hero.ts, about.ts, projects.ts, experience.ts, education.ts
  types/          content.ts
public/           images, resume.pdf
```

## 2. Content and data

- Keep all text, links and image paths in `content/`. Components only display them.
- Define a type for each kind of content, so a missing field fails the type check.
- Order lists in the data file, newest first.
- Use a stable `id` or `slug` as the React `key`.
- Everything in this repo and in `public/` can become public. Leave out your home address, ID numbers and keys.

```ts
// src/types/content.ts
export type Hero = { heading: string; lines: [string, string]; cta: { label: string; href: string } }
export type About = { paragraphs: string[]; photo: { src: string; alt: string }; skills: string[] }
export type Project = {
  slug: string; title: string; summary: string; tech: string[]
  image: { src: string; alt: string }; repo?: string; demo?: string
}
export type Experience = { id: string; role: string; org: string; start: string; end?: string; points: string[] }
export type Education = { id: string; school: string; programme: string; start: string; end?: string }
```

```ts
// src/content/hero.ts
import type { Hero } from '@/types/content'

export const hero: Hero = {
  heading: 'Welcome to my portfolio',
  lines: ["I'm Shavinda, a Computer Science and Engineering undergraduate.", 'University of Moratuwa.'],
  cta: { label: 'View my work', href: '#projects' },
}
```

## 3. Sections

**Hero**
- One `h1`, a two-line description and one centred button.
- The text must be readable before any animation loads.
- Keep the particle effect in its own client component. Pause it when off screen and simplify it on phones.
- Check text contrast over the moving background.

**About**
- Two or three short paragraphs: who you are, what you build, what you're looking for.
- List only skills you can discuss in an interview.

**Projects**
- Show your best three to six.
- For each: the problem, your part, the stack and the result.
- Link the code and a live demo where possible. Give each repo a README and screenshots.
- For team work, say what you did yourself.

**Experience (bookshelf)**
- Each book is a real `<button>` that works with Tab, Enter and Space.
- Show the details as normal text, not inside an image or canvas.
- On narrow screens, stack the books or switch to a list.
- Don't rely on hover: touch screens don't have it.

**Education**
- Say that you're an undergraduate, with your expected graduation year.

## 4. Next.js

- Components are Server Components by default. Add `'use client'` only to the parts that need state, effects or browser APIs.
- Use `next/image` with `width` and `height` (or `fill` with `sizes`). Preload only the main hero image.
- Load fonts with `next/font`. Two families are usually enough.
- Keep the page static.

## 5. Design and animation

- Define colours and fonts once as theme variables in `globals.css`.
- Design for phones first.
- Animate `transform` and `opacity`, which are cheap to render.
- Respect reduced motion, including in the particle effect (for example, with `useReducedMotion` from `motion/react`).
- Don't hide content permanently if an animation fails to run.

## 6. Accessibility

- Use `header`, `nav`, `main`, `section` and `footer`, with headings in order.
- Write useful `alt` text; use `alt=""` for decoration.
- Keep a visible focus outline.
- Aim for a contrast ratio of at least 4.5:1 for body text.

## 7. SEO and sharing

- Set `title`, `description`, `metadataBase` and Open Graph data through the Metadata API.
- Add a share image, favicon, `sitemap.ts` and `robots.ts`.
- Put your name in the page title.


## 8. Before you publish

- [ ] All links, the resume and contact details work
- [ ] No placeholder text or spelling mistakes
- [ ] Checked on a real phone
- [ ] Whole page usable with the keyboard only
- [ ] Reduced-motion setting tested
- [ ] Lighthouse run on the deployed site, main issues fixed

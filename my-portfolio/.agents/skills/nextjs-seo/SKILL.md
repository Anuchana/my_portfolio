---
name: nextjs-seo
description: SEO rules for Next.js App Router sites. Use when adding or editing pages, metadata, images, sitemap, robots or structured data, or when asked for an SEO review.
---

# Next.js SEO

## Metadata
- Use the `metadata` export or `generateMetadata`, only in Server Components. Don't hand-write `<head>` tags.
- In the root layout, set `metadataBase` to the production URL and a title template:

```ts
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'), // replace
  title: { default: 'Site name', template: '%s | Site name' },
  description: 'One plain sentence about the site.',
  openGraph: { type: 'website', siteName: 'Site name' },
}
```

- Give every page a unique title and description.
- Set `alternates.canonical` on each page, not in the root layout, where child pages would inherit it.
- A page's `openGraph` object replaces the parent's, so repeat the fields you need.
- In dynamic routes, `await params` in `generateMetadata`, and call `notFound()` for missing content.

## Crawling
- Add `app/sitemap.ts` with public, canonical URLs only.
- Add `app/robots.ts` that links to the sitemap. Make sure production isn't blocked.
- Use `robots: { index: false }` on pages that shouldn't appear in search. robots.txt alone doesn't prevent indexing.

## Content
- One `h1` per page, with headings in order.
- Render important text on the server, not only after a click or animation.
- Use `next/link` with descriptive link text.
- Use short, readable slugs.
- Write for people. Don't stuff keywords.

## Images and speed
- Use `next/image` with meaningful `alt` text and correct `sizes`.
- Preload only the main above-the-fold image.
- Load fonts with `next/font`.
- Keep `'use client'` components small and lazy-load heavy effects.

## Sharing and structured data
- Add `opengraph-image` (1200 x 630) and a favicon in `app/`.
- Add JSON-LD that matches what's visible on the page (`Person` for a portfolio, `LocalBusiness` for a business). Never invent ratings or reviews.

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
/>
```

## Review checklist
1. Run `npm run build` and fix errors.
2. Check titles, descriptions and canonicals in the rendered HTML.
3. Open `/sitemap.xml` and `/robots.txt`.
4. Run Lighthouse on the production build.
5. After deploying, submit the sitemap in Google Search Console.

Report problems with the file and fix. Don't promise search rankings.

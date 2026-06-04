# ENVY CAINE Official Site Starter

This bundle contains a Codex-ready Next.js starter for the official ENVY CAINE artist website and FINESSTIONAL brand/drop hub.

## What is included

- Dark mode cinematic website
- Reactive canvas fire/ember homepage
- Custom generated ENVY CAINE wordmark assets
- Custom generated EC mark and Finesstional badge assets
- Uploaded artist, video, and merch imagery optimized into `public/assets`
- Music, Videos, Finesstional/Merch, Updates, About, and Contact pages
- Editable data files for all official links, videos, music, merch, and updates
- Vercel Analytics integration
- Commerce-ready environment placeholders for Shopify or Stripe
- Sanity CMS notes and starter schemas for a future admin dashboard

## Quick start

```bash
cd envy-caine-site
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Where to edit content

- Official links, booking, socials, bio: `data/site.ts`
- Music and releases: `data/music.ts`
- YouTube videos: `data/videos.ts`
- Finesstional products: `data/merch.ts`
- Updates/news: `data/updates.ts`

## Launch checklist

Before the live launch, confirm:

- Final domain name
- Correct Brownsville location wording in bio
- Product price, sizes, inventory, shipping, and return/refund policy
- Shopify or Stripe account details
- Final email/SMS capture tool if you want signups
- Final downloadable press photos if a press kit is added

## Important implementation notes

The merch checkout is intentionally disabled in V1 because product price, inventory, shipping rules, and payment platform are not finalized yet. The data model already has a `checkoutUrl` slot so checkout can be turned on later.

The homepage uses a generated ember background and reactive canvas overlay. When official video clip files are available, add compressed `.mp4` and `.webm` loops to `public/assets/video/` and extend `components/FireHero.tsx` to use them as the background layer.

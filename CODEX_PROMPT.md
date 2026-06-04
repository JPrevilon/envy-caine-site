# Codex-ready build prompt for ENVY CAINE official site

You are working inside the included `envy-caine-site` Next.js project. Build and polish this as the official ENVY CAINE artist website and FINESSTIONAL brand/drop hub.

## Project goal

Create a premium dark-mode artist website for ENVY CAINE showcasing music, music videos, YouTube content, Finesstional merchandise, updates, booking, and official links. The homepage must feel cinematic, gritty, dark, and high-end, with reactive fire/ember motion and video-world energy.

## Source facts and required content

Use these official links:

- Instagram: `https://www.instagram.com/cokajigga_`
- YouTube channel: `https://www.youtube.com/channel/UCw9no6TlDStixPkBWr5WdAg`
- Spotify: `https://open.spotify.com/artist/6JTGVTeIMHOhhqoM2e4mwW`
- Apple Music: `https://music.apple.com/gh/artist/envy-caine/1296025824`
- SoundCloud: `https://soundcloud.com/envy-caine-483370453`
- Audiomack: `https://audiomack.com/envy-caine`
- Tidal: `https://tidal.com/artist/9188330`
- TikTok: `https://www.tiktok.com/@envy.caine63`
- X/Twitter: `https://x.com/Real_envycaine`
- Facebook: `https://www.facebook.com/envy.caine.92/`
- Booking: `envycaine@gmail.com`
- Management: `envycaine@icloud.com`

Use these music priorities:

- Newest release: `Envy Caine x Cash0 Swervinn - Marathon` — `https://www.youtube.com/watch?v=sqXzhfGaKuI`
- Biggest song: `Talkin Spicy` — `https://www.youtube.com/watch?v=BZjl4B1VIvE`
- Best music video: `Target Practice` — `https://youtu.be/WbMknL1MB_M?si=f2Fi8OQs2rlyE7Rs`
- Important EP/project: `FOREVER SITUATED 2` — `https://open.spotify.com/album/3r1G8GJMlwI5mKlME8m90U`
- Upcoming release: `Karate`
- Homepage video features: `On The Radar Freestyle`, `Never Had`, `Bankroll`, `Situations`

Use these brand phrases carefully:

- Situation Gang
- More times bagging small times
- Forever Situated
- Bloodbath
- Feel Me
- Finesstional slogan: `NO CRUMB LEFT BEHIND`

Avoid saying anything that explicitly promotes gang violence. Keep copy focused on music, discipline, hustle, story, visuals, brand, and completion.

## Visual direction

ENVY CAINE logo direction:

- Fire/inferno wordmark
- Sharp all-caps lettering
- Cracked concrete / steel / tactical texture
- Dark red and ember glow accents
- Premium cinematic feel, not cheap flame clip art

Finesstional brand direction:

- Black/white/ash palette
- Distressed print aesthetic
- Streetwear label feel
- Product status should remain `Coming Soon` until checkout details are provided

## Required pages

Build or polish these pages:

- `/` Home
- `/music`
- `/videos`
- `/merch`
- `/updates`
- `/about`
- `/contact`

## Homepage requirements

The homepage must include:

- Full-screen hero
- ENVY CAINE custom logo wordmark
- Reactive fire/ember canvas overlay
- Dark gritty background using generated ember assets and uploaded artist/video imagery
- CTA buttons: Watch Videos, Stream Music, Shop Finesstional
- Featured music cards
- Featured video cards
- Finesstional coming-soon product preview
- About/story block
- Updates section
- Social links

If official video clips are not present, do not fake playable local video. Use image-based motion and YouTube-linked video cards. Add TODO comments explaining where compressed hero loops should be placed when available.

## Assets included

Use these local assets:

- `public/assets/logo/envy-caine-wordmark.png`
- `public/assets/logo/envy-caine-wordmark-flat.png`
- `public/assets/logo/envy-caine-wordmark.svg`
- `public/assets/logo/ec-mark.png`
- `public/assets/logo/finesstional-wordmark.png`
- `public/assets/logo/finesstional-badge.png`
- `public/assets/generated/hero-fire-embers.png`
- `public/assets/generated/og-home.png`
- `public/assets/artist/envy-portrait.webp`
- `public/assets/artist/envy-thatford-ave.webp`
- `public/assets/artist/envy-studio-situation.webp`
- `public/assets/artist/envy-lifestyle-car.webp`
- `public/assets/merch/finesstional-mission-complete-tee.webp`
- `public/assets/video-thumbnails/on-the-radar-freestyle.webp`

## Technical stack

Use the project as a Next.js App Router site with TypeScript, Tailwind CSS, Framer Motion, Lucide icons, and Vercel Analytics.

Keep data editable through these files for V1:

- `data/site.ts`
- `data/music.ts`
- `data/videos.ts`
- `data/merch.ts`
- `data/updates.ts`

Prepare but do not fully enable:

- Shopify or Stripe checkout
- Sanity CMS dashboard
- Email/SMS capture

## Implementation checklist

1. Run `npm install`.
2. Run `npm run typecheck` and fix TypeScript issues.
3. Run `npm run build` and fix build issues.
4. Improve responsive spacing and mobile navigation.
5. Make the fire canvas performant on mobile.
6. Confirm all external links open correctly.
7. Confirm images have good alt text where meaningful.
8. Keep merch checkout disabled until price, inventory, shipping, and payment platform are finalized.
9. Keep bio wording neutral until the correct Brownsville location is confirmed.
10. Commit the polished site.

## Suggested next enhancements

After V1 works:

- Add real compressed hero video loops in `public/assets/video/`.
- Connect Sanity CMS for updates, releases, videos, and product drops.
- Connect Shopify Storefront API or Stripe Checkout for Finesstional.
- Add email/SMS capture with Klaviyo, Mailchimp, Beehiiv, or Twilio.
- Add an EPK/press-kit download page.

## Acceptance criteria

The finished app should feel like a high-end artist/brand hub, not a generic template. It should be fast, mobile-responsive, dark, cinematic, and clear. All official links and priority music/videos must be present. Finesstional must appear as a real coming-soon streetwear drop with the Mission Complete tee featured prominently.

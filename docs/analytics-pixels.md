# Analytics and Future Pixels

Vercel Analytics is already mounted in `app/layout.tsx` through `@vercel/analytics/react`.

## Active Now

- Vercel Analytics only
- No Facebook Pixel
- No TikTok Pixel
- No ad retargeting scripts

## Where Future Pixels Should Go

When paid media is approved, add pixel components near the existing analytics mount in `app/layout.tsx`, inside `<body>` and after the main site shell.

Use a small client component for each provider so scripts can be gated by environment variables, consent settings, and production-only checks.

Suggested future files:

- `components/analytics/FacebookPixel.tsx`
- `components/analytics/TikTokPixel.tsx`
- `components/analytics/ConversionEvents.tsx`

## Required Before Adding Pixels

- Confirm pixel IDs from the ad accounts.
- Confirm consent/privacy requirements.
- Add environment variables for pixel IDs.
- Decide which events are allowed: page view, lead submit, notify-me submit, checkout opened.
- Keep commerce events disabled until Shopify or Stripe checkout is live.

## Do Not Add Yet

- Facebook Pixel base script
- TikTok Pixel base script
- Google Ads tags
- Checkout conversion events
- Server-side conversion API

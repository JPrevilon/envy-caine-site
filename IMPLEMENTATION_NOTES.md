# Implementation notes for developer/Codex

## Copy correction

The source bio draft includes conflicting location wording and some pronoun issues. Do not publish the raw bio unchanged. The starter site uses safer neutral copy until the team confirms whether the correct public wording should be Brownsville, Brooklyn/NY or Brownsville, Texas.

## Commerce

The user wants to sell from the site eventually, but the Finesstional store is not live and product price, inventory, shipping, and checkout platform are not finalized. Use coming-soon product cards in V1. Activate checkout only after those details are provided.

## Homepage motion

The fire/reactive homepage is currently built with generated ember art plus a canvas particle overlay. This avoids autoplay/audio issues and keeps the V1 launchable without video files. When official clips are available, add:

- `public/assets/video/hero-loop.mp4`
- `public/assets/video/hero-loop.webm`
- `public/assets/video/hero-poster.webp`

Then update `components/FireHero.tsx` to render a muted autoplay video layer behind the existing overlays.

## Admin dashboard

Local `data/*.ts` files are the editing layer for V1. Use Sanity when the team needs a real dashboard.

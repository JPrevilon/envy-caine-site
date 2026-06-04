# Sanity CMS notes

The site is CMS-ready but intentionally ships with local data files for V1. When the team is ready for an admin dashboard:

1. Create a Sanity project.
2. Add schemas for `update`, `release`, `video`, and `productDrop`.
3. Put the Sanity project ID and dataset in `.env.local`.
4. Replace the local data imports in `app/updates/page.tsx`, `app/music/page.tsx`, `app/videos/page.tsx`, and `app/merch/page.tsx` with GROQ queries.

Starter schema examples are in `sanity/schemaTypes`.

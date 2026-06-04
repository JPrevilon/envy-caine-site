# Admin Dashboard Plan

This V1 site keeps updates editable through `data/updates.ts`. The goal is to keep the current site stable while making the content model easy to move into Sanity later.

## Current V1 Source

- Source of truth: `data/updates.ts`
- Public index: `/updates`
- Detail pages: `/updates/[slug]`
- Supported categories: Music, Videos, Finesstional, Shows, Press
- Required fields: `title`, `slug`, `category`, `date`, `excerpt`, `body`, `image`, `featured`

## Future Sanity Content Model

Create an `update` document with:

- `title`: string, required
- `slug`: slug, required and unique
- `category`: string, one of Music, Videos, Finesstional, Shows, Press
- `date`: date, required
- `excerpt`: text, required
- `body`: Portable Text blocks
- `image`: image with alt text field
- `featured`: boolean

The local `sanity/schemaTypes/update.ts` file is prepared as a lightweight schema stub. Do not treat it as a complete Studio installation until Sanity client config, environment variables, dataset, project id, and Studio routing are added.

## Connection Steps

1. Confirm the Sanity project id, dataset, API version, and Studio route.
2. Add environment variables for the Sanity project and dataset.
3. Add a typed Sanity client in `lib/`.
4. Replace local imports from `data/updates.ts` with GROQ queries.
5. Map Portable Text into the existing detail page body area.
6. Keep `slug.current` stable so existing URLs do not break.
7. Add preview/draft mode only after the public pages are stable.
8. Add editorial roles and publishing workflow in Sanity.

## Migration Notes

- Keep the local data file as a fallback until Sanity content is published.
- Import the existing V1 update objects into Sanity with matching slugs.
- Use the same category labels to avoid UI changes.
- Preserve `featured` behavior: the first featured item becomes the lead update.
- Shows and Press can remain empty; the UI already has empty states.

## Not In V1

- No full Sanity Studio setup.
- No live preview mode.
- No auth or admin route inside this Next.js app.
- No automated content import script.

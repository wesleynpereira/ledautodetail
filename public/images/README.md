# Real photos needed here

Automated scraping of Instagram and Google Business Profile photos was not
performed (both require an authenticated session and scraping violates their
Terms of Service). Every image slot in the site currently renders a visible
`[REPLACE: ...]` placeholder box instead of a broken image.

To finish the site, manually export photos from:
- Instagram: https://www.instagram.com/ledautodetailing7/ (save posts/reels
  thumbnails via the app's built-in save/share, or ask the client for the
  original files)
- Google Business Profile photo gallery for LED Auto Detailing (Thomaston, CT)

Drop files into these folders using the filenames already referenced in
`data/gallery.ts` and `data/services.ts`:

- `before-after/` — paired before/after shots (e.g. `sedan-1-before.jpg` / `sedan-1-after.jpg`)
- `gallery/cars/`, `gallery/boats/`, `gallery/aircraft/` — finished-result photos by category
- `shop/` — storefront and van/mobile-unit photos
- `instagram/` — curated best-performing posts for the homepage mini gallery

Once files are added, remove the corresponding `isPlaceholder: true` flags in
`data/gallery.ts` (and drop `ImagePlaceholder` usage in favor of `next/image`
where noted) so the real photos render.

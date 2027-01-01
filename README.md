# DLaMAchic-k theme-enabled site

## Files
- `index.html` — official top page, including links to all three short stories
- `ss/name-exchange.html` — short story 01
- `ss/opening-five-minutes.html` — short story 02
- `ss/first-sweet-juice.html` — short story 03
- `ss/ss04-delicious-beyond.html` — short story 04
- `accessibility.html` — accessibility information page
- `assets/theme.css` — shared light/dark palette, component overrides, and story navigation
- `assets/theme.js` — shared theme initialization, persistence, and accessible toggle

## Deploy
Upload the contents of this folder while preserving the `ss/` and `assets/` directories.
The top page links to each story under `ss/`. Story pages link to the previous/next story
and to the story index on the top page. Story pages load shared assets from `../assets/`.

## Theme behavior
- First visit follows `prefers-color-scheme`.
- A manual selection is saved under `localStorage` key `dlamachic-k-theme`.
- The saved selection overrides OS preference on subsequent pages and visits.
- The toggle is keyboard-operable and exposes its state via `aria-pressed` and `aria-label`.
- Reduced-motion preferences are respected.

## Package note
This archive contains the files included in the uploaded package. The referenced character
images (`sayoi.PNG` and `akina.png`) are not included in this ZIP, so retain the corresponding
image files in the site root when deploying if they are part of the existing hosted site.


## Artist visuals
The official artist visuals are stored in `images/`:
- `sayoi-artist-full.webp` — Sayoi full-body artist photo
- `akina-artist-full.webp` — Akina full-body artist photo
- `sayoaki-artist-main.webp` — paired unit key visual

On the top page, the paired key visual appears in the MEMBER section. Select either member's existing bust-up portrait to open the corresponding full-body visual. The image viewer supports the close button and Escape key.

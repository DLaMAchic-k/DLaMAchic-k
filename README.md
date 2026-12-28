# DLaMAchic-k theme-enabled site

## Files
- `index.html` — official top page, including links to all three short stories
- `ss/name-exchange.html` — short story 01
- `ss/opening-five-minutes.html` — short story 02
- `ss/first-sweet-juice.html` — short story 03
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
All six official artist images are stored in `images/` as WebP:
- `sayoi-profile.webp` — Sayoi bust-up profile photo
- `akina-profile.webp` — Akina bust-up profile photo
- `sayoaki-artist-main.webp` — paired full-body unit key visual
- `sayoaki-together.webp` — paired horizontal photo
- `sayoi-artist-full.webp` — Sayoi full-body artist photo
- `akina-artist-full.webp` — Akina full-body artist photo

On the top page, the horizontal paired photo appears in the hero area and the paired full-body key visual appears in the MEMBER section. Select either member's bust-up portrait to open the corresponding full-body visual. The SS pages use the same WebP profile portraits for their character images. The image viewer supports the close button, backdrop click, Escape key, and returns keyboard focus to the portrait button when closed.

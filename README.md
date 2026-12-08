# Ramble website (design prototype)

Static site: plain HTML, CSS and a little vanilla JavaScript. No build step, no frameworks, no paid services.
Hosted on GitHub Pages from the dedicated Ramble repo (ramblecommunity/ramble): https://ramblecommunity.github.io/ramble/
**This is a Stage 2 design prototype for approval.** The directory profiles are drafts awaiting artist consent.

## Structure

```
index.html          Homepage: hero logo (with first-pass mouth animation) + collage
directory.html      Creative Directory: filter chips + search
contact.html        Contact & submissions form
css/styles.css      All styles (palette, layout, responsive, reduced-motion)
js/home.js          Builds the collage from data/home.json
js/mouth.js         Mouth "chomp" animation (skipped for reduced motion)
js/directory.js     Builds directory cards from data/artists.json, filters, search
js/contact.js       Enquiry-type buttons, shows directory consent options, form handling
data/home.json      Homepage collage: pinned about card, pinned opening photo, then reorderable items
data/artists.json   Directory profiles (one block per artist)
assets/brand/       Logo (cut-out PNG), logo layers for the animation, paper texture, favicons, OG image
assets/fonts/       Self-hosted fonts (Instrument Serif, Newsreader, Courier Prime)
assets/img/         RAMBLE001 photos and text cards from Instagram (600px and 1200px, WebP + JPG)
assets/img/artists/ Directory card photos
assets/video/       Short muted loop of the "I Dare You" reel + poster
```

## Preview locally

From this folder run `python3 -m http.server 8000`, then open http://localhost:8000.
(Opening the HTML files directly from disk won't load the JSON data files.)

## Add an image to the homepage collage

1. Export the photo at 600px and 1200px wide, as WebP and JPG, into `assets/img/`, named like
   `my-photo-600.webp`, `my-photo-1200.webp`, `my-photo-600.jpg`, `my-photo-1200.jpg`.
   (Any image tool works; on a Mac, Preview can resize and export.)
2. Open `data/home.json` and copy an existing block in `"items"` (not the pinned `"about"` or `"opening"` cards). Change:
   - `"src"`: the path without the size suffix, e.g. `"assets/img/my-photo"`
   - `"alt"`: a short description of the image (for screen readers and SEO)
   - `"caption"`: optional small caption under the image
   - `"link"`: optional Instagram link
   - `"type"`: `"image"`, `"note"` (a text card on paper) or `"video"`
   - `"size": "wide"` makes an item span both columns (the full row). Landscape photos use the full row; the landscape reel is slightly narrower so it does not dominate the page.
   - For a video, also set `"src"` to the mp4, `"poster"` to a still image, and `"audio": true` if it
     has sound. Videos autoplay muted, loop, and show a Mute/Unmute button when `"audio"` is true.
     Only one video plays with sound at a time. Do not re-encode clips; a lossless faststart remux is enough.
3. Two cards are pinned and must stay where they are (do not move, reorder or restyle them):
   - `"about"`: the Ramble intro note. Always first — top-left on desktop, at the top on phones.
   - `"opening"`: the RAMBLE001 photo of three people stacking hands on the couch. Always second —
     top-right on desktop, directly under the about card on phones.
   The order of `"items"` is the order of everything after those two: left to right, then down
   (2 per row on desktop, 1 per row on phones). An artist's text card goes directly before the
   photos of that artist or their work.

### Swap a homepage image

1. Export the new image in the same four versions as the old one (600px and 1200px wide, WebP and JPG)
   with the **same file name**, e.g. `ramble001-pedals-600.webp`, `ramble001-pedals-600.jpg`,
   `ramble001-pedals-1200.webp`, `ramble001-pedals-1200.jpg`, and overwrite the old files in `assets/img/`.
   Nothing else needs to change. (If the browser still shows the old image, hard-refresh.)
2. If you give the new image a different name instead, change that block's `"src"` in `data/home.json`
   to the new path without the `-600`/`-1200` suffix.
3. Update `"alt"` (and `"caption"` if there is one) so they describe the new image.
4. To reorder, cut and paste whole blocks inside `"items"`. To remove an item, delete its block
   in `"items"` only — you can leave the image files in `assets/img/` in case they're wanted later.
   Keep an artist's text card directly before their photos. Swaps and reorders only affect `"items"`;
   leave the pinned `"about"` and `"opening"` cards where they are.

## Add an artist to the directory

1. Put a card photo in `assets/img/artists/` at 480px wide and a larger size, WebP + JPG, named
   `name-480.webp`, `name-480.jpg`, `name-hi.webp`, `name-hi.jpg`. Use a post image rather than the tiny profile picture.
   If you replace an artist's photo, give the new files a new name (e.g. `tilli-kay-telecaster-480.jpg`)
   and point `"photo"` in `data/artists.json` at it. Reusing the old file name can leave visitors seeing the old photo from their browser cache.
2. Open `data/artists.json` and copy an artist block. Fill in name, handle, disciplines, bio, location,
   links and contact preference.
3. **Bios are about the artist only.** Normally use the artist's own original bio, word for word.
   Don't write bios around Ramble events, and don't mention RAMBLE001 or other Ramble events in a
   directory bio. (The homepage text cards are different: they come from Ramble's own event posts.)
4. `"bio"` can be a list of paragraphs, e.g. `"bio": ["First paragraph.", "Second paragraph."]`,
   or one piece of text. The card shows the first paragraph; if there are more, a "Read more" link
   reveals the rest. Blank lines in a single text also split it into paragraphs.
5. Leave `"status": "draft-pending-consent"` until the artist agrees to be listed. That shows the
   "Draft, awaiting artist consent" badge. Change it to `"published"` to remove the badge.
6. Don't put private contact details (e.g. personal email addresses) in this file.

## Contact form

The form posts to Formspree, but the endpoint is a placeholder (`YOUR_FORM_ID`) and
`data-endpoint-ready="false"`, so it currently shows a "prototype" message instead of sending.
When the Ramble Gmail exists: create a Formspree form that delivers to it, put its ID in the form's
`action` in `contact.html`, and set `data-endpoint-ready="true"`.

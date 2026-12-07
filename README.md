# Ramble website (design prototype)

Static site: plain HTML, CSS and a little vanilla JavaScript. No build step, no frameworks, no paid services.
Built to go straight onto GitHub Pages later. **This is a Stage 2 design prototype for approval. Nothing has been published.**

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
data/home.json      Homepage collage items (one block per image/note/video)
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
2. Open `data/home.json` and copy an existing block in `"items"`. Change:
   - `"src"`: the path without the size suffix, e.g. `"assets/img/my-photo"`
   - `"alt"`: a short description of the image (for screen readers and SEO)
   - `"caption"`: optional small caption under the image
   - `"link"`: optional Instagram link
   - `"type"`: `"image"`, `"note"` (a text card on paper) or `"video"`
   - `"size": "wide"` makes an item span the full width (used for the reel).
3. The order in the file is the order on the page.

## Add an artist to the directory

1. Put a card photo in `assets/img/artists/` at 480px wide and a larger size, WebP + JPG, named
   `name-480.webp`, `name-480.jpg`, `name-hi.webp`, `name-hi.jpg`. Use a post image rather than the tiny profile picture.
2. Open `data/artists.json` and copy an artist block. Fill in name, handle, disciplines, bio, location,
   links and contact preference.
3. Leave `"status": "draft-pending-consent"` until the artist agrees to be listed. That shows the
   "Draft, awaiting artist consent" badge. Change it to `"published"` to remove the badge.
4. Don't put private contact details (e.g. personal email addresses) in this file.

## Contact form

The form posts to Formspree, but the endpoint is a placeholder (`YOUR_FORM_ID`) and
`data-endpoint-ready="false"`, so it currently shows a "prototype" message instead of sending.
When the Ramble Gmail exists: create a Formspree form that delivers to it, put its ID in the form's
`action` in `contact.html`, and set `data-endpoint-ready="true"`.

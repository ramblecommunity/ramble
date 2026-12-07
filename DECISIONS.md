# Decisions

- **Plain static HTML/CSS/JS.** No build step or framework, so it can be hosted free on GitHub Pages and maintained by anyone who can edit a text file.
- **Content in JSON data files.** The homepage collage (`data/home.json`) and directory (`data/artists.json`) are data-driven, so adding an image or artist is one copied block. Trade-off: pages need JavaScript to show the collage and cards (a `<noscript>` fallback shows one image on the homepage).
- **Logo untouched.** The hero uses the supplied logo art. The supplied "transparent" PNG actually had an opaque white rectangle behind the logo, so the white was removed with a colour-to-alpha conversion. Composited back onto white it matches the original to within 1/255.
- **Mouth animation (first pass).** The logo was split into three layers along natural boundaries: top teeth + splatters, the RAMBLE wordmark, and bottom teeth + splatters. They're stacked exactly on top of each other, so at rest the result is identical to the original logo. CSS transforms move the jaws (open, snap shut, settle) once on load and on hover/tap. It only animates transforms, and it's disabled for `prefers-reduced-motion`.
- **Supplied green-screen clip not used.** `ramble-clip-1.mp4` is a 4.5s logo animation on a green screen: the logo builds up piece by piece, holds, then breaks apart. The logo in it has a pale outline and green fringing that the original logo doesn't have, and it ends on an empty frame, so it can't loop or rest on the real logo.
- **Paper background.** A seamless tile was made from the blank texture around the logo in `ramble-logo-texture-square.jpg`. The text-card slides from Instagram use `mix-blend-mode: multiply` so their paper blends into the page.
- **Palette** sampled from the logo: crimson teeth `#861f2f`, maroon wordmark `#4f1523`, paper `#ebe8e4`.
- **Typography.** Instrument Serif for headings (editorial, journal feel), Newsreader for body text, Courier Prime for small labels (a nod to old Tumblr). All self-hosted, with no Google Fonts requests.
- **Collage layout.** CSS multi-column masonry, 3 columns on desktop and 2 on mobile, with the reel as a full-width "wide" item.
- **Reel.** A 10-second muted loop (720px wide, ~230 KB) cut from the "I Dare You" reel, autoplaying only when reduced motion isn't requested. The full 22 MB video isn't in the site. The caption credits the artists and links to the Instagram reel.
- **Images.** WebP with JPG fallback, two sizes with `srcset`, and lazy-loading below the fold.
- **Directory drafts.** The three real artist profiles are marked `draft-pending-consent` and show a visible badge. Louis A.'s email address from his Instagram bio is deliberately left out; his contact preference is "Via Instagram".
- **Forms.** Markup is ready for Formspree. The endpoint is a TODO until the Ramble Gmail exists. Directory-specific fields and the three publishing-consent checkboxes (profile, photos, contact details) only appear for "Join the directory".
- **Relative links everywhere**, so the site works from any URL or subfolder (including a GitHub Pages project path).
- **Local only.** Git repo initialised locally. Nothing pushed, and GitHub Pages not enabled.

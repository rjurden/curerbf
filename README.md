# #CureRBF cat slideshow

A full-screen, auto-rotating photo slideshow with #CureRBF across the bottom and an optional public visitor counter. It's plain HTML, CSS, and JavaScript with no build step, so any static host works.

## Files

| File | What it is |
|---|---|
| `config.js` | **The only file you normally edit.** Photos, hashtag, timing, counter. |
| `index.html` | Page structure |
| `style.css` | Look and layout |
| `script.js` | Slideshow and counter logic |
| `photos/` | Your images go here |

## 1. Add your cat photos

1. Copy your photos into the `photos` folder.
2. In `config.js`, replace the `placeholder-…svg` lines with your filenames, for example `"photos/mittens-1.jpg",`.
3. Delete the placeholder SVGs if you like.

Tips:
- Resize photos to about 2000 px on the long side before uploading. Phone originals (4–10 MB each) will make the site slow to load.
- Photos are shown whole (never cropped), with a blurred copy filling the empty space. On wide screens the hashtag covers the bottom ~quarter of the image, so photos with the cat in the upper or middle part look best.
- iPhone HEIC files won't display in most browsers. Export them as JPG first.

## 2. Preview on your computer

Double-click `index.html`. Space pauses, arrow keys step through photos. (The counter won't show until step 4.)

## 3. Put it online (free options)

**Netlify Drop (easiest, no account required to try):** go to app.netlify.com/drop and drag the whole `curerbf-site` folder onto the page. You get a URL right away. Create a free account to keep it permanently and pick a nicer name.

**GitHub Pages:** create a public repository, upload these files to it, then Settings → Pages → deploy from the `main` branch. The site appears at `https://<username>.github.io/<repo>/`.

Either host lets you attach your own domain later (e.g. curerbf.org) if you buy one.

## 4. Turn on the visitor counter

The site uses [GoatCounter](https://www.goatcounter.com), a free, privacy-friendly analytics service (no cookies, no personal data collected, so no cookie banner needed).

1. Sign up at goatcounter.com and choose a site code, e.g. `curerbf`.
2. In your GoatCounter dashboard, open **Settings** and turn on the option that allows showing visitor counts on your website. The public counter won't load without it.
3. In `config.js`, set `goatcounterCode: "curerbf"` (your code), and re-upload.

Your GoatCounter dashboard also shows private detail the public counter doesn't: visits per day, which sites sent people, countries, devices.

**Please double-check:** I couldn't reach GoatCounter's documentation from my build environment, so the counter is written from my knowledge of their API (`https://<code>.goatcounter.com/counter/TOTAL.json`) rather than verified against current docs. If the number never appears after step 4, see goatcounter.com/help/visitor-counter and compare it with the bottom of `script.js`. If the counter fails, it stays hidden instead of showing an error.

Notes on the number itself:
- It's an estimate. People with ad blockers often aren't counted, so the real number is usually somewhat higher.
- New visits can take a minute or so to show up.

## Customizing

Everything in `config.js`:
- `hashtag`: the big text
- `tagline`: an optional smaller line underneath, e.g. a sentence about what RBF is or a link to donate
- `secondsPerPhoto`: how long each photo stays up

# For Cookie 💗

A small single-page gift site: photo moments, a gift box to open, hearts and
sparkles, and background music. Plain HTML, CSS and JavaScript. No build step,
no framework, no server: open `index.html`.

## Run it

Double-click `index.html`, or serve the folder:

```bash
npx serve .
```

Sound starts only after the first tap, which is a browser rule rather than a bug.

## Layout

```
index.html    markup for every moment
style.css     the whole design
script.js     scenes, gift interactions, hearts, audio
images/       the photos the page shows
music/        background track
sounds/       click, gift-open, sparkle, heart-pop and paper-unfold effects
```

## Media

The photos in `images/` and the audio in `music/` and `sounds/` are personal
files, not stock placeholders. Replacing them means swapping the file and
keeping the same name, or editing the matching `src` in `index.html` and
`script.js`. There are no tests and no build: the browser is the check.

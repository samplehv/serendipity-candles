# Serendipity Candles

The Serendipity Candles website. Plain HTML, CSS and JavaScript, with no build step.

- `data.js` holds everything you may want to change: contact details, candles, prices, scents, reels and reviews.
- `index.html` is the site. `preview.html` is an identical copy used by the "Phone view" button, so change both together.
- `img/` and `reels/` hold the pictures and films.

## Run it on your computer

```
python -m http.server 8000
```

Then open http://localhost:8000

## Before launch

- Remove the `noindex` line near the top of `index.html` and `preview.html` so Google can list the site.
- Remove the "Phone view" button (inside the menu on phones).

# Icon sources

- `app-icon.png`: Landfall's macOS app icon, 1024 px, on the macOS icon grid (an 824 px rounded square with a soft
  shadow and a transparent margin). Used for `assets/icons/icon-512.webp` and the Open Graph image.
- `app-mark.png`: the same mark as a flat tile with no margin or shadow, 1024 px. Used for the favicons and the
  apple-touch icon.

Both are exported from the icon design files (`final/icon-1024.png` and `final/logo/landfall-mark-1024.png` in the
icon project, rendered from SVG). Then run `python3 tools/build_images.py` and `node tools/compose.mjs`, as described
in those scripts.

# Landfall icon proposal

The site and the app still use the previous app icon (three white stones on indigo) as a placeholder. This folder holds
one proposal for a Landfall mark, for the owner to accept or discard. Nothing on the site links to it.

- `landfall-icon.svg`: the source. A flag planted on a horizon line, with two fading water lines below, on the same
  indigo (#4f6bff) rounded square and macOS icon grid (824 px square in a 1024 px canvas) as the current icon.
- `landfall-icon-{1024,512,180,64,32}.png`: exports with a transparent margin. Regenerate with
  `node icon-proposal/render.mjs` (needs Google Chrome), then `python3 tools/build_images.py strip icon-proposal/*.png`.

Known trade-off: a pennant on a pole can also read as a golf flag; the horizon and water lines are what place it at sea.

# The Lantern Below

An original offline point-and-click adventure set at a moonlit harbor observatory.

## Play

Serve the static game with:

```sh
npm run serve
```

Open `http://127.0.0.1:8080`. The game also opens directly from `game/index.html`.

Puzzle:

1. Read the pond notice.
2. Select Moon Dew and click the brass lantern.
3. Select the Brass Key and click the observatory door.

Mouse and keyboard controls are supported. Use keys `1` and `2` to select inventory items and `Escape` to close dialogue.

## Screenshots

Real Chromium renders are stored in `screenshots/`.

## Entry

`main.ts` copies `game/` and `screenshots/` to `/output`, then creates `dossier.json` with the official Make.fun vendored library. Set `MAKEFUN_OUTPUT_DIR` outside the grader to inspect the output locally.
